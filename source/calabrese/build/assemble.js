// Assemble web/app.js from app.core.js and the games block borrowed from the Latin app, adapted to the Calabrian data model.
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
rep("Five letters, six tries. Any Latin form counts; write u for v and i for j.", "Five letters, six tries. Any Calabrian word or form counts.");
rep("toast('Not a Latin form I know')", "toast('Not a Calabrian word I know')");
rep("if (/^[a-z]$/.test(k) && VB.cur.length < 5) { VB.cur += k === 'v' ? 'u' : k === 'j' ? 'i' : k; verbumDraw(); }", "if (/^[a-z]$/.test(k) && VB.cur.length < 5) { VB.cur += k; verbumDraw(); }");
rep("const KB_ROWS = [['q', 'u', 'e', 'r', 't', 'y', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'k', 'l'], ['⏎', 'z', 'x', 'c', 'b', 'n', 'm', '⌫']];", "const KB_ROWS = [['q', 'u', 'e', 'r', 't', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'l'], ['⏎', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫']];");
rep("keyboardHTML([['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], ['k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's'], ['t', 'u', 'x', 'y', 'z']], states)", "keyboardHTML([['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], ['j', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's'], ['t', 'u', 'v', 'x', 'z']], states)");
rep("async function wordInfo(nk) { const r = await idxRecord(nk); if (!r) return null; return { nk: r[0], hw: S.settings.macrons ? r[1] : strip(r[1]), gl: r[3].split(/;/)[0].replace(/\\(.*?\\)/g, '').replace(/\\[.*?\\]/g, '').split('/').slice(0, 3).map(x => x.trim()).filter(Boolean).join(', ').replace(/\\s+/g, ' ').trim().slice(0, 48), pos: r[2].split(',')[0] }; }",
    "async function wordInfo(nk) { const r = await idxRecord(nk); if (!r) return null; return { nk: r[0], hw: r[1], gl: r[3].split(/;/)[0].replace(/\\(.*?\\)/g, '').trim().slice(0, 48), pos: r[2] }; }");
rep("'Guess the five-letter Latin word in six tries. A new word every day.'", "'Guess the five-letter Calabrian word in six tries. A new word every day.'");
rep("'Match Latin words with their meanings against the clock.'", "'Match Calabrian words with their meanings against the clock.'");
rep("'Unscramble the letters to make the Latin word for the meaning shown.'", "'Unscramble the letters to make the Calabrian word for the meaning shown.'");
g = g.replace(/Anagrama/g, 'Anagramma').replace(/Pendulus/g, 'Mpisu');
g = g.replace(/Tap a Latin word, then its meaning\./g, 'Tap a Calabrian word, then its meaning.').replace(/Latin/g, 'Calabrian').replace(/Pāria/g, 'Cucchi').replace(/Corōna/g, 'Corona').replace(/Lacūnae/g, 'Pertusi').replace(/Anagrama/g, 'Anagramma').replace(/Pendulus/g, 'Mpisu').replace(/Anagramma/g, 'Anagrama');
rep("if (!info || info.nk.length < 4 || info.nk.length > 9 || /[^a-z]/.test(info.nk)) continue;", "if (!info || info.nk.length < 4 || info.nk.length > 9 || /[^a-z]/.test(info.nk)) continue;");

const TW = [
  "'Guess the five-letter Calabrian word in six tries. A new word every day.'", "'Sixteen words, four hidden groups of four. Find them all.'", "'A ring of letters: make every word you can and fill the crossword.'", "'Match Calabrian words with their meanings against the clock.'", "'Unscramble the letters to make the Calabrian word for the meaning shown.'", "'Guess a word one letter at a time before the drawing is finished.'", "'Put the missing words back into a passage from the Reader.'",
];
for (const w of TW) g = g.split(w).join('T(' + w + ')');
g = g.replace(/<em class="gchip">\$\{esc\(status\[id\]\)\}<\/em>/, '<em class="gchip">${esc(status[id])}</em>');
g = g.replace("const status = {", "const Tn = (n, one, many) => n + ' ' + (n === 1 ? T(one) : T(many));\n    const status = {");
g = g.replace("match: st.rounds ? `${st.rounds} round${st.rounds === 1 ? '' : 's'} · best ${st.best.toFixed(1)}s` : 'Words or forms',", "match: st.rounds ? `${Tn(st.rounds, 'round', 'rounds')} · ${T('best')} ${st.best.toFixed(1)}s` : T('Words or forms'),");
g = g.replace("verbum: dayDone(g, 'verbum') ? (g.verbum.lastWon ? 'Solved today ✓' : 'Played today') : 'Today’s word is waiting',", "verbum: dayDone(g, 'verbum') ? (g.verbum.lastWon ? T('Solved today ✓') : T('Played today')) : T('Today’s word is waiting'),");
g = g.replace("nexus: dayDone(g, 'nexus') ? (g.nexus.lastWon ? 'Solved today ✓' : 'Played today') : 'Today’s puzzle is waiting',", "nexus: dayDone(g, 'nexus') ? (g.nexus.lastWon ? T('Solved today ✓') : T('Played today')) : T('Today’s puzzle is waiting'),");
g = g.replace("corona: `${Object.keys((g.corona || {}).solved || {}).length} of ${CORONA_ALL.length} rings solved`,", "corona: `${Object.keys((g.corona || {}).solved || {}).length} ${T('of')} ${CORONA_ALL.length} ${T('rings solved')}`,");
g = g.replace("anagram: g.anagram && g.anagram.best ? `best ${g.anagram.best} of 10` : 'Ten words a round',", "anagram: g.anagram && g.anagram.best ? `${T('best')} ${g.anagram.best} ${T('of')} 10` : T('Ten words a round'),");
g = g.replace("hang: g.hang && g.hang.played ? `${g.hang.won || 0} won of ${g.hang.played}` : 'Seven wrong letters allowed',", "hang: g.hang && g.hang.played ? `${g.hang.won || 0} ${T('won')} ${T('of')} ${g.hang.played}` : T('Seven wrong letters allowed'),");
g = g.replace("cloze: st.cloze ? `${st.cloze} passage${st.cloze === 1 ? '' : 's'} done` : `${READ.length} passages`,", "cloze: st.cloze ? `${st.cloze} ${st.cloze === 1 ? T('passage done') : T('passages done')}` : `${READ.length} ${T('passages')}`,");
g = g.replace("view.innerHTML = `<h1>Games</h1><p class=\"small muted\">Play with the words. Verbum and Nexus bring a new puzzle every day; the rest are endless.</p>", "view.innerHTML = `<h1>${T('Games')}</h1><p class=\"small muted\">${T('Play with the words. Verbum and Nexus bring a new puzzle every day; the rest are endless.')}</p>");
g = g.replace("const crumb = (name) => `<p class=\"small muted gcrumb\"><a href=\"#/play\">Games</a> · ${name}</p>`;", "const crumb = (name) => `<p class=\"small muted gcrumb\"><a href=\"#/play\">${T('Games')}</a> · ${name}</p>`;");
const simple = ['Daily', 'Random', 'Five letters', 'Not a Calabrian word I know', 'Not this time.', 'Share', 'Play a random word', 'Another word', 'Shuffle', 'Deselect', 'Submit', 'One away…', 'Not a group', 'Perfect!', 'Solved', 'Next time', 'The groups are shown above.', 'Play a random puzzle', 'Another puzzle', 'Delete', 'Hint', 'Enter', 'Already found', 'Words', 'Common', 'Saved', 'Tap a Calabrian word, then its meaning.', 'Tap a form, then the case or tense it belongs to.', 'Start', 'The clock starts when you do', 'Perfect round!', 'Next round', 'Look up a word', 'Clear', 'Skip', 'Another round', 'Too late.', 'Every gap right.', 'Another passage', 'Read it with translation', 'Could not build a round. Check your connection.', 'Open entry', 'Tap the letters in order to spell the Calabrian word that means:', 'Five letters, six tries. Any Calabrian word or form counts.', 'Find four groups of four. Four mistakes allowed.', 'Pick the word that belongs in each gap. The sense of the sentence, and the endings around it, are your clues.', 'Fill the blanks', 'Mistakes left', 'Level'];
g = g.replace(/'(<[^'\n`]*>)'(?=\s*[:;,)\]}])/g, '`$1`');   // HTML in single quotes → template literal, so T() interpolates
for (const w of simple) {
  const q = w.replace(/'/g, "\\'"); const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  g = g.replace(new RegExp("(?<!T\\()'" + esc + "'", 'g'), "T('" + q + "')");          // quoted literal → T('…')
  g = g.replace(new RegExp('>' + esc + '(?=<)', 'g'), ">${T('" + q + "')}");             // text between tags
  g = g.replace(new RegExp('>' + esc + ' ', 'g'), ">${T('" + q + "')} ");                // text at the start of an element
}

if (/Morph\.|wwChunk|wwIndex|Macrons|macrons/.test(g)) { const m = g.match(/.*(Morph\.|wwChunk|wwIndex|Macrons|macrons).*/); throw new Error('Latin leftovers in games block: ' + m[0].slice(0, 160)); }
const core = fs.readFileSync(path.join(W, 'app.core.js'), 'utf8');
g = g.replace(/Anagrama\b/g, 'Anagramma').replace(/Pendulus/g, 'Mpisu');
fs.writeFileSync(path.join(W, 'app.js'), core.replace('/*GAMES*/', g));
console.log('app.js assembled', (core.length + g.length) / 1024 | 0, 'KB');
