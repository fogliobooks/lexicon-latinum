/* Persistence: settings, per-course progress, daily log. localStorage with debounced writes,
   plus JSON export/import. Nothing here ever resets by itself. */
(function (root) {
  'use strict';
  const PREFIX = 'sermo.';
  const read = (k, d) => { try { const v = localStorage.getItem(PREFIX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); return true; } catch (e) { console.warn('store', e); return false; } };
  const DEFAULTS = {
    theme: 'auto', fontSize: 18, lessonLength: 20, autoAdvance: 700, inputMode: 'type', speaking: false,
    autoplay: true, slowRate: 0.7, retention: 0.9, reviewMix: 0.3, romanTyping: false, sound: true, animations: true,
    introStyle: 'card', keyboard: true, showMarks: {}, dailyGoalMin: 0
  };
  const S = { settings: Object.assign({}, DEFAULTS, read('settings', {})), progress: {}, timers: {} };
  function saveSettings() { write('settings', S.settings); }
  function setSetting(k, v) { S.settings[k] = v; saveSettings(); }
  function progress(lang) {
    if (!S.progress[lang]) S.progress[lang] = Object.assign({ cards: {}, units: {}, days: {}, meta: { started: 0, lastAt: 0, totalSecs: 0, totalReviews: 0, totalCorrect: 0, milestones: {} } }, read('p.' + lang, {}));
    return S.progress[lang];
  }
  function saveProgress(lang, immediate) {
    clearTimeout(S.timers[lang]);
    if (immediate) return write('p.' + lang, S.progress[lang]);
    S.timers[lang] = setTimeout(() => write('p.' + lang, S.progress[lang]), 400);
  }
  const dayKey = t => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function logReview(lang, ok, secs, isNew) {
    const p = progress(lang); const k = dayKey(); const d = p.days[k] || (p.days[k] = { n: 0, ok: 0, secs: 0, novel: 0 });
    d.n++; if (ok) d.ok++; d.secs += Math.min(secs || 0, 60); if (isNew) d.novel++;
    p.meta.totalReviews++; if (ok) p.meta.totalCorrect++; p.meta.totalSecs += Math.min(secs || 0, 60); p.meta.lastAt = Date.now(); if (!p.meta.started) p.meta.started = Date.now();
    saveProgress(lang);
  }
  function exportAll() {
    const out = { app: 'sermo', version: 1, exported: new Date().toISOString(), settings: S.settings, progress: {} };
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PREFIX + 'p.')) out.progress[k.slice(PREFIX.length + 2)] = read(k.slice(PREFIX.length)); }
    return JSON.stringify(out);
  }
  /* Import merges: a card is taken from whichever side has the higher stability; day logs are summed where missing. */
  function importAll(json) {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    if (!data || data.app !== 'sermo') throw new Error('Not a Sermo export');
    let cards = 0;
    for (const [lang, inc] of Object.entries(data.progress || {})) {
      const p = progress(lang);
      for (const [id, c] of Object.entries(inc.cards || {})) { const cur = p.cards[id]; if (!cur || (c.s || 0) > (cur.s || 0) || (c.reps || 0) > (cur.reps || 0)) { p.cards[id] = c; cards++; } }
      for (const [id, u] of Object.entries(inc.units || {})) { const cur = p.units[id] || {}; p.units[id] = Object.assign({}, u, cur, { completed: cur.completed || u.completed, started: cur.started || u.started }); }
      for (const [k, d] of Object.entries(inc.days || {})) if (!p.days[k]) p.days[k] = d;
      const m = inc.meta || {}; p.meta.started = Math.min(p.meta.started || m.started || 0, m.started || p.meta.started || 0) || (p.meta.started || m.started || 0);
      p.meta.totalReviews = Math.max(p.meta.totalReviews, m.totalReviews || 0); p.meta.totalCorrect = Math.max(p.meta.totalCorrect, m.totalCorrect || 0); p.meta.totalSecs = Math.max(p.meta.totalSecs, m.totalSecs || 0);
      Object.assign(p.meta.milestones, m.milestones || {});
      saveProgress(lang, true);
    }
    if (data.settings) { S.settings = Object.assign({}, DEFAULTS, data.settings); saveSettings(); }
    return cards;
  }
  function resetCourse(lang) { S.progress[lang] = { cards: {}, units: {}, days: {}, meta: { started: 0, lastAt: 0, totalSecs: 0, totalReviews: 0, totalCorrect: 0, milestones: {} } }; saveProgress(lang, true); }
  root.Store = { S, DEFAULTS, read, write, setSetting, saveSettings, progress, saveProgress, logReview, dayKey, exportAll, importAll, resetCourse };
})(typeof window !== 'undefined' ? window : globalThis);
