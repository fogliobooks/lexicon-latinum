// Checks the kids content: unique ids, pictures present, audio voiced, distinct glosses within a topic.
const fs = require('fs'), path = require('path'); const root = path.resolve(__dirname, '../..');
const KIDS = { langs: {}, lang(c, d) { this.langs[c] = d; } };
new Function('KIDS', fs.readFileSync(root + '/kids/content/it.js', 'utf8'))(KIDS);
const L = KIDS.langs.it; const man = JSON.parse(fs.readFileSync(root + '/kids/audio/manifest.json'));
let err = 0; const ids = new Set(), tids = new Set(); let words = 0, sents = 0;
const pic = c => { if (!fs.existsSync(`${root}/kids/img/${c}.svg`)) { console.log('  missing picture', c); err++; } };
const voiced = (k, t) => { if (!man[k] || !man[k][t]) { console.log('  not voiced', k, t); err++; } };
for (const t of L.topics) {
  if (tids.has(t.id)) { console.log('dup topic', t.id); err++; } tids.add(t.id); pic(t.icon); voiced('it', t.it);
  if (t.words.length < 8) { console.log('  few words in', t.id); err++; }
  const its = new Set();
  for (const w of t.words) { words++; if (ids.has(w.id)) { console.log('  dup word id', w.id); err++; } ids.add(w.id); pic(w.pic); voiced('it', w.it); voiced('it-slow', w.it); if (its.has(w.it)) { console.log('  dup word', w.it); err++; } its.add(w.it); if (!w.en) err++; }
  for (const s of t.sentences || []) { sents++; s.pics.forEach(pic); voiced('it', s.it); voiced('it-slow', s.it); if (!s.pics.length || s.pics.length > 4) err++; }
  if ((t.sentences || []).length < 3) { console.log('  few sentences in', t.id); err++; }
}
for (const p of L.praise.concat(L.again, L.extra || [])) voiced('it', p);
for (const l of fs.readFileSync(root + '/source/kids/helper-en.txt', 'utf8').split('\n').filter(Boolean)) voiced('en', l.trim());
console.log(`kids/it: ${L.topics.length} topics, ${words} words, ${sents} sentences, ${Object.keys(man.it).length + Object.keys(man['it-slow']).length + Object.keys(man.en).length} clips, ${err} errors`);
process.exit(err ? 1 : 0);
