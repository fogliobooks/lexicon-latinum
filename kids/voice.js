/* Voices through Web Audio. They play the way game sounds do: no lock-screen player, no "now playing" banner,
   nothing for the phone to treat as a song. Clips are decoded once and kept, so a word starts the moment it is asked for.
   play() always settles: true when the line has been said (or cannot be), false when something else cut in. */
window.Voice = (() => {
  let ctx = null, out = null, manifest = null, cur = null, primed = false, gen = 0;
  const bufs = new Map(); const MAX = 90; const log = [];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const ready = fetch('audio/manifest.json').then(r => r.json()).then(m => { manifest = m; }).catch(() => { });
  function ac() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.connect(ctx.destination); } catch (e) { ctx = null; } }
    return ctx;
  }
  /* The phone suspends audio until a finger touches the screen, and again after a call or a trip to another app. */
  function wake() { const c = ac(); if (c && c.state !== 'running') { try { const p = c.resume(); if (p && p.catch) p.catch(() => { }); } catch (e) { } } return c; }
  function unlock() {
    const c = wake(); if (primed) return; primed = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }   // heard even when the ringer switch is on silent
    if (c) { try { const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); } catch (e) { } }
    if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { } }
  }
  const urlOf = (kind, text) => { const f = manifest && manifest[kind] && manifest[kind][text]; return f ? `audio/${kind}/${f}` : null; };
  function load(u) {
    if (bufs.has(u)) { const p = bufs.get(u); bufs.delete(u); bufs.set(u, p); return p; }
    const c = ac(); if (!c) return Promise.reject(new Error('no audio'));
    const p = fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(ab => new Promise((res, rej) => { try { const q = c.decodeAudioData(ab, res, rej); if (q && q.catch) q.catch(rej); } catch (e) { rej(e); } }));
    p.catch(() => bufs.delete(u));
    bufs.set(u, p); if (bufs.size > MAX) bufs.delete(bufs.keys().next().value);
    return p;
  }
  async function preload(list) { await ready; list.forEach(([kind, text]) => { const u = urlOf(kind, text); if (u) load(u).catch(() => { }); }); }
  function stop() {
    gen++; const c = cur; cur = null;
    if (c) { clearTimeout(c.guard); if (c.src) { try { c.src.onended = null; c.src.stop(); } catch (e) { } } c.res(false); }
    if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) { } }
  }
  /* Last resort when a clip is missing or cannot be fetched: the device's own voice. */
  function tts(kind, text) {
    return new Promise(res => {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return res(true);
      const me = { src: null, res, guard: 0 }; cur = me;
      const end = () => { if (cur === me) { cur = null; clearTimeout(me.guard); res(true); } };
      const u = new SpeechSynthesisUtterance(text); u.lang = kind === 'en' ? 'en-US' : 'it-IT'; u.rate = kind === 'it-slow' ? 0.6 : kind === 'en' ? 0.8 : 0.9;
      u.onend = end; u.onerror = end; me.guard = setTimeout(end, 2500 + text.length * 140);
      try { speechSynthesis.speak(u); } catch (e) { end(); }
    });
  }
  async function play(kind, text) {
    stop(); const my = gen; log.push([kind, text]); if (log.length > 300) log.shift();
    await ready; if (my !== gen) return false;
    const u = urlOf(kind, text); const c = ac();
    if (!u || !c) return tts(kind, text);
    let buf = null; try { buf = await Promise.race([load(u), wait(5000).then(() => null)]); } catch (e) { buf = null; }
    if (my !== gen) return false;
    if (!buf) return tts(kind, text);
    if (c.state !== 'running') { wake(); await wait(150); if (my !== gen) return false; if (c.state !== 'running') return true; }
    return new Promise(res => {
      const src = c.createBufferSource(); src.buffer = buf; src.connect(out);
      const me = { src, res, guard: 0 }; cur = me;
      const end = () => { if (cur !== me) return; cur = null; clearTimeout(me.guard); try { src.onended = null; src.stop(); } catch (e) { } res(true); };
      src.onended = end; me.guard = setTimeout(end, buf.duration * 1000 + 1200);
      try { src.start(0); } catch (e) { end(); }
    });
  }
  return { unlock, wake, play, stop, preload, ctx: ac, log, get busy() { return !!cur; } };
})();
