// Assemble web/app.js from app.core.js and the games block borrowed from the Latin app, adapted to the Trevisan data model.
const fs = require('fs'), path = require('path');
const W = path.join(__dirname, '../web');
let g = fs.readFileSync(path.join(__dirname, 'games.part.js'), 'utf8');
const rep = (a, b) => { if (!g.includes(a)) throw new Error('games block: missing ' + a.slice(0, 60)); g = g.split(a).join(b); };
// form-matching round: conjugations instead of Latin paradigms
const start = g.indexOf('  async function makeFormPairs() {'); const end = g.indexOf('  async function newRound() {');
g = g.slice(0, start) + `  async function makeFormPairs() {
    const verbs = shuffle(CV.filter(w => w[1] === 'v' && !/\\s/.test(w[0])).map(w => w[0]));
    const names = { pres: 'present', impf: 'imperfect', fut: 'future', cond: 'conditional', subj: 'present subjunctive', isubj: 'imperfect subjunctive' };
    const P = ['1st sg', '2nd sg', '3rd sg', '1st pl', '2nd pl', '3rd pl'];
    for (const v of verbs) {
      const c = TM.conjugate(v); const all = [];
      for (const t in names) TM.withClitics(c.tenses[t]).forEach((f, i) => all.push({ la: f, en: names[t] + ', ' + P[i] }));
      const seen = new Set(), byLabel = new Set(), pairs = [];
      for (const x of shuffle(all)) { const bare = x.la.replace(/^(te|el|la|i|le) /, ''); if (seen.has(bare) || byLabel.has(x.en) || all.filter(y => y.la.replace(/^(te|el|la|i|le) /, '') === bare).length > 1) continue; seen.add(bare); byLabel.add(x.en); pairs.push({ la: x.la, en: x.en, nk: norm(v) }); if (pairs.length === 5) break; }
      if (pairs.length === 5) { G.word = v; return pairs; }
    }
    return [];
  }
` + g.slice(end);
rep("const la = S.settings.macrons ? r[1] : strip(r[1]);", "const la = r[1];");
rep("const ok = VERBA_ALL.some(x => x[0] === w) || await (async () => { const arr = await idx(w[0]); if (arr.some(r => r[0] === w)) return true; const wi = await wwIndex(w[0]); return Morph.analyze(w, wi).length > 0; })();", "const ok = VERBA_ALL.some(x => x[0] === w) || await isKnownForm(w);");
rep("Five letters, six tries. Any Latin form counts; write u for v and i for j.", "Five letters, six tries. Any Trevisan word or form counts.");
rep("toast('Not a Latin form I know')", "toast('Not a Trevisan word I know')");
rep("if (/^[a-z]$/.test(k) && VB.cur.length < 5) { VB.cur += k === 'v' ? 'u' : k === 'j' ? 'i' : k; verbumDraw(); }", "if (/^[a-z]$/.test(k) && VB.cur.length < 5) { VB.cur += k; verbumDraw(); }");
rep("const KB_ROWS = [['q', 'u', 'e', 'r', 't', 'y', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'k', 'l'], ['⏎', 'z', 'x', 'c', 'b', 'n', 'm', '⌫']];", "const KB_ROWS = [['q', 'u', 'e', 'r', 't', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'l'], ['⏎', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫']];");
rep("keyboardHTML([['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], ['k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's'], ['t', 'u', 'x', 'y', 'z']], states)", "keyboardHTML([['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], ['j', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's'], ['t', 'u', 'v', 'x', 'z']], states)");
rep("async function wordInfo(nk) { const r = await idxRecord(nk); if (!r) return null; return { nk: r[0], hw: S.settings.macrons ? r[1] : strip(r[1]), gl: r[3].split(/;/)[0].replace(/\\(.*?\\)/g, '').replace(/\\[.*?\\]/g, '').split('/').slice(0, 3).map(x => x.trim()).filter(Boolean).join(', ').replace(/\\s+/g, ' ').trim().slice(0, 48), pos: r[2].split(',')[0] }; }",
    "async function wordInfo(nk) { const r = await idxRecord(nk); if (!r) return null; return { nk: r[0], hw: r[1], gl: r[3].split(/;/)[0].replace(/\\(.*?\\)/g, '').trim().slice(0, 48), pos: r[2] }; }");
rep("'Guess the five-letter Latin word in six tries. A new word every day.'", "'Guess the five-letter Trevisan word in six tries. A new word every day.'");
rep("'Match Latin words with their meanings against the clock.'", "'Match Trevisan words with their meanings against the clock.'");
rep("'Unscramble the letters to make the Latin word for the meaning shown.'", "'Unscramble the letters to make the Trevisan word for the meaning shown.'");
g = g.replace(/Tap a Latin word, then its meaning\./g, 'Tap a Trevisan word, then its meaning.').replace(/Latin/g, 'Trevisan').replace(/Pāria/g, 'Cópie').replace(/Corōna/g, 'Corona').replace(/Lacūnae/g, 'Busi').replace(/Anagramma/g, 'Anagrama');
rep("if (!info || info.nk.length < 4 || info.nk.length > 9 || /[^a-z]/.test(info.nk)) continue;", "if (!info || info.nk.length < 4 || info.nk.length > 9 || /[^a-z]/.test(info.nk)) continue;");
if (/Morph\.|wwChunk|wwIndex|Macrons|macrons/.test(g)) { const m = g.match(/.*(Morph\.|wwChunk|wwIndex|Macrons|macrons).*/); throw new Error('Latin leftovers in games block: ' + m[0].slice(0, 160)); }
const core = fs.readFileSync(path.join(W, 'app.core.js'), 'utf8');
fs.writeFileSync(path.join(W, 'app.js'), core.replace('/*GAMES*/', g));
console.log('app.js assembled', (core.length + g.length) / 1024 | 0, 'KB');
