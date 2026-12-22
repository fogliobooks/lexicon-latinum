/* Course registry, loader and indexer. Course files call SERMO.defineCourse / SERMO.addUnits /
   SERMO.defineScript; SERMO.load(code) fetches a course's files on demand and builds the indexes the
   engine uses. */
(function (root) {
  'use strict';
  const SERMO = root.SERMO = root.SERMO || {};
  SERMO.base = SERMO.base || '';
  const raw = { courses: {}, units: {}, scripts: {}, vocab: {} };
  SERMO.defineCourse = function (c) { raw.courses[c.code] = c; raw.units[c.code] = raw.units[c.code] || []; };
  SERMO.addUnits = function (code, units) { (raw.units[code] = raw.units[code] || []).push(...units); };
  SERMO.addVocab = function (code, sets) { (raw.vocab[code] = raw.vocab[code] || []).push(...sets); };
  SERMO.defineScript = function (s) { raw.scripts[s.id] = s; };
  SERMO.scripts = raw.scripts;
  const built = {}, loading = {};
  function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = SERMO.base + src; s.onload = res; s.onerror = () => rej(new Error('failed to load ' + src)); document.head.appendChild(s); }); }
  SERMO.entry = code => (SERMO.registry || []).find(r => r.code === code);
  SERMO.load = async function (code) {
    if (built[code]) return built[code];
    if (loading[code]) return loading[code];
    const entry = SERMO.entry(code); if (!entry) throw new Error('unknown course ' + code);
    loading[code] = (async () => {
      for (const f of entry.files) if (!raw.courses[code] || !loadedFiles.has(f)) { await loadScript(f); loadedFiles.add(f); }
      const script = raw.courses[code].script;
      if (script && script !== 'latin' && !raw.scripts[script]) await loadScript('scripts/' + script + '.js');
      built[code] = index(raw.courses[code], raw.units[code], raw.vocab[code] || []); built[code].scriptPack = raw.scripts[script] || null;
      return built[code];
    })();
    return loading[code];
  };
  const loadedFiles = new Set();
  /* Build lookup tables. */
  function index(meta, units, vocab) {
    const C = { vocab: (vocab || []).slice(), vocabById: {}, vocabWords: {}, vocabSetOf: {}, meta, code: meta.code, units: units.slice(), unitById: {}, items: {}, itemList: [], sentences: {}, sentList: [], itemUnit: {}, sentUnit: {}, sentencesByItem: {}, grammar: {}, grammarUnit: {}, levels: meta.levels || [], unitsByLevel: {}, scriptPack: null };
    C.units.forEach((u, i) => {
      u.index = i; C.unitById[u.id] = u; (C.unitsByLevel[u.level] = C.unitsByLevel[u.level] || []).push(u);
      for (const g of u.grammar || []) { C.grammar[g.id] = g; C.grammarUnit[g.id] = u.id; }
      for (const it of u.items || []) { C.items[it.id] = it; C.itemList.push(it); C.itemUnit[it.id] = u.id; it.unit = u.id; }
      for (const s of u.sentences || []) { C.sentences[s.id] = s; C.sentList.push(s); C.sentUnit[s.id] = u.id; s.unit = u.id; for (const w of s.words || []) (C.sentencesByItem[w] = C.sentencesByItem[w] || []).push(s.id); }
    });
    for (const v of C.vocab) { C.vocabById[v.id] = v; for (const w of v.words || []) { C.vocabWords[w.id] = w; C.vocabSetOf[w.id] = v.id; w.set = v.id; } }
    C.showField = meta.display && meta.display.showField;
    C.disp = x => (C.showField && x && x[C.showField]) || (x && x.l2) || '';
    C.compare = Object.assign({ lang: meta.code, accents: 'lenient', typoTolerance: true, equivalents: [] }, meta.compare || {});
    return C;
  }
  SERMO.index = index;
  SERMO.built = built;
})(typeof window !== 'undefined' ? window : globalThis);
