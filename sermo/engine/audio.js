/* Audio: pre-generated clips (sermo/audio/<lang>/<key>.mp3, keyed by a 64-bit FNV-1a of the text)
   with a ranked browser-voice fallback. One <audio> element is reused so iOS allows programmatic
   playback after the first tap. */
(function (root) {
  'use strict';
  const manifests = {}; const extra = {}; let el = null; let unlocked = false; let current = null;
  const voices = { list: [], byLocale: {} };
  function fnv64(str) {
    let h = 0xcbf29ce484222325n; const P = 0x100000001b3n; const bytes = new TextEncoder().encode(str);
    for (const b of bytes) { h ^= BigInt(b); h = (h * P) & 0xffffffffffffffffn; }
    return h.toString(16).padStart(16, '0');
  }
  const normText = s => String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim();
  const key = (lang, text) => fnv64(lang + '\n' + normText(text));
  function base() { const b = (root.SERMO && root.SERMO.base) || ''; return b; }
  async function manifest(lang) {
    if (manifests[lang] !== undefined) return manifests[lang];
    manifests[lang] = null;
    try { const r = await fetch(base() + 'audio/' + lang + '/index.json', { cache: 'force-cache' }); if (r.ok) manifests[lang] = await r.json(); } catch (e) { }
    return manifests[lang];
  }
  function ensureEl() { if (!el) { el = new Audio(); el.preload = 'auto'; el.setAttribute('playsinline', ''); } return el; }
  /* Call from a user gesture (Start button) so later programmatic plays work on iOS. */
  function unlock() { if (unlocked) return; unlocked = true; try { const a = ensureEl(); a.muted = true; a.src = 'data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCA'; a.play().catch(() => { }).finally(() => { a.muted = false; }); } catch (e) { } if (root.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { } } }
  function info(lang, text) { const m = manifests[lang]; const k = key(lang, text); if (m && m[k]) return Object.assign({ key: k }, m[k]); if (extra[lang] && extra[lang][k]) return { key: k, src: 'tatoeba', external: true }; return null; }
  function has(lang, text) { return !!info(lang, text); }
  function url(lang, text) { const i = info(lang, text); if (i && !i.external) return base() + 'audio/' + lang + '/' + i.key + '.mp3'; const x = extra[lang] && extra[lang][key(lang, text)]; return x || null; }
  /* Register an external clip for a text (e.g. a Tatoeba sentence streamed from its server). */
  function register(lang, text, u) { (extra[lang] = extra[lang] || {})[key(lang, text)] = u; }
  function preload(lang, text) { const u = url(lang, text); if (u) { try { const a = new Audio(); a.preload = 'auto'; a.src = u; } catch (e) { } } }
  function stop() { try { if (el) { el.pause(); } if (root.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } }
  function loadVoices() {
    if (!root.speechSynthesis) return [];
    voices.list = speechSynthesis.getVoices() || []; voices.byLocale = {};
    return voices.list;
  }
  if (root.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  const GOOD = /natural|premium|enhanced|siri|neural|google|wavenet|journey|studio/i, BAD = /espeak|compact|novelty|whisper|bells|bad news|good news|zarvox|trinoids|cellos|bubbles|boing|deranged|hysterical|albert|fred|junior|kathy|ralph/i;
  function pickVoice(locale) {
    if (!voices.list.length) loadVoices();
    if (voices.byLocale[locale]) return voices.byLocale[locale];
    const lang2 = locale.split('-')[0].toLowerCase();
    const cands = voices.list.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(lang2) && !BAD.test(v.name));
    cands.sort((a, b) => score(b, locale) - score(a, locale));
    voices.byLocale[locale] = cands[0] || null; return cands[0] || null;
  }
  function score(v, locale) { let s = 0; const l = v.lang.toLowerCase().replace('_', '-'); if (l === locale.toLowerCase()) s += 5; if (GOOD.test(v.name)) s += 10; if (/premium/i.test(v.name)) s += 3; if (/enhanced/i.test(v.name)) s += 2; if (/natural|neural/i.test(v.name)) s += 4; if (v.localService === false) s += 1; if (/microsoft .* online/i.test(v.name)) s += 2; return s; }
  /* Play text. opts: { slow, locale, onend } Returns a promise that resolves when playback starts (or fails silently). */
  async function play(lang, text, opts) {
    opts = opts || {}; stop();
    const rate = opts.slow ? (root.Store ? root.Store.S.settings.slowRate : 0.7) : 1;
    await manifest(lang);
    const u = url(lang, text);
    if (u) {
      const a = ensureEl(); current = u;
      if (a.src !== new URL(u, location.href).href) a.src = u;
      a.playbackRate = rate; try { a.preservesPitch = true; a.mozPreservesPitch = true; } catch (e) { }
      a.onended = () => { if (opts.onend) opts.onend(); };
      try { a.currentTime = 0; await a.play(); return 'file'; } catch (e) { /* fall through to TTS */ }
    }
    if (root.speechSynthesis && root.SpeechSynthesisUtterance) {
      const utt = new SpeechSynthesisUtterance(normText(opts.ttsText || text));
      const locale = opts.locale || lang; const v = pickVoice(locale);
      if (v) utt.voice = v; utt.lang = (v && v.lang) || locale; utt.rate = opts.slow ? Math.max(0.5, rate) : 0.95;
      utt.onend = () => { if (opts.onend) opts.onend(); };
      try { speechSynthesis.speak(utt); return 'tts'; } catch (e) { }
    }
    if (opts.onend) opts.onend();
    return 'none';
  }
  function voiceLabel(lang, text, locale) { const i = info(lang, text); if (i) return i.src === 'll' ? 'Native speaker recording' + (i.by ? ' · ' + i.by : '') : i.src === 'tatoeba' ? 'Native speaker recording (Tatoeba)' + (i.by ? ' · ' + i.by : '') : 'Studio voice' + (i.by ? ' · ' + i.by : ''); const v = root.speechSynthesis ? pickVoice(locale || lang) : null; return v ? 'Device voice · ' + v.name : 'No voice available'; }
  /* Download every clip of a course into the service-worker cache for offline use. */
  async function downloadAll(lang, onProgress) {
    const m = await manifest(lang); if (!m) return 0; const keys = Object.keys(m); let done = 0;
    const cache = root.caches ? await caches.open('sermo-audio') : null;
    const q = keys.slice(); const workers = Array.from({ length: 6 }, async () => { while (q.length) { const k = q.shift(); const u = base() + 'audio/' + lang + '/' + k + '.mp3'; try { if (cache) { const hit = await cache.match(u); if (!hit) { const r = await fetch(u); if (r.ok) await cache.put(u, r); } } else { await fetch(u); } } catch (e) { } done++; if (onProgress) onProgress(done, keys.length); } });
    await Promise.all(workers); return done;
  }
  root.AudioKit = { fnv64, key, manifest, info, has, url, play, stop, preload, unlock, pickVoice, loadVoices, voiceLabel, downloadAll, register };
})(typeof window !== 'undefined' ? window : globalThis);
