// VERBA: five-letter Calabrian words for the word game; CORONA: letter-ring crosswords. From the core vocabulary and Wiktionary lemmas with English glosses.
const fs = require('fs'), path = require('path');
const TM = require('../web/cal-morph.js');
const W = path.join(__dirname, '../web');
const vocab = new Map(); // norm form -> {hw, g}
const add = (w, hw, g, r) => { const k = TM.norm(w); if (!/^[a-z]{3,8}$/.test(k)) return; const prev = vocab.get(k); if (!prev || r < prev.r) vocab.set(k, { hw, g, r }); };
for (const L of 'abcdefghijklmnopqrstuvxyz') {
  const f = path.join(W, 'data', L + '.json'); if (!fs.existsSync(f)) continue;
  for (const e of JSON.parse(fs.readFileSync(f, 'utf8'))) {
    if (!e.en.length && !e.src.core) continue;
    const r = e.src.core ? 0 : (e.src.scn || e.src.ml) ? 1 : 3; const g = e.en[0] || ('it. ' + e.it[0]);
    add(e.hw, e.hw, g, r);
    if (e.pos === 'n' && !/\s/.test(e.nk)) add(e.f && e.f.pl || TM.plural(e.hw, e.g), e.hw, g, r + 1);
    if (e.pos === 'adj') { const a = TM.adjForms(e.hw); for (const x of a.slice(1)) add(x, e.hw, g, r + 1); }
    if (e.pos === 'v' && !/\s/.test(e.nk)) { try { const c = TM.conjugate(e.hw, { cls: e.v && e.v.cls }); for (const t in c.tenses) if (t !== 'pperf' && t !== 'subj') for (const x of c.tenses[t]) add(x, e.hw, g, r + 2); for (const x of c.ppForms) add(x, e.hw, g, r + 1); add(c.ger, e.hw, g, r + 2); } catch (err) { } }
  }
}
console.log('forms', vocab.size);
const VERBA = [...vocab].filter(([k, v]) => k.length === 5 && v.r <= 1 && TM.norm(v.hw) === k).map(([k, v]) => [k, v.hw, v.g.slice(0, 60)]).sort();
console.log('verba', VERBA.length);
const seeds = [...vocab].filter(([k, v]) => (k.length === 6 || k.length === 7) && v.r === 0 && TM.norm(v.hw) === k && new Set(k).size === k.length).map(([k]) => k);
function canMake(w, letters) { const pool = letters.split(''); for (const c of w) { const i = pool.indexOf(c); if (i < 0) return false; pool.splice(i, 1); } return true; }
function layout(words) {
  const cells = new Map(); const placed = []; const key = (x, y) => x + ',' + y;
  const canPlace = (w, x, y, d) => { let cross = 0; for (let i = 0; i < w.length; i++) { const cx = d ? x : x + i, cy = d ? y + i : y; const c = cells.get(key(cx, cy)); if (c) { if (c !== w[i]) return false; cross++; continue; } if (d) { if (cells.has(key(cx - 1, cy)) || cells.has(key(cx + 1, cy))) return false; } else { if (cells.has(key(cx, cy - 1)) || cells.has(key(cx, cy + 1))) return false; } } if (d) { if (cells.has(key(x, y - 1)) || cells.has(key(x, y + w.length))) return false; } else { if (cells.has(key(x - 1, y)) || cells.has(key(x + w.length, y))) return false; } return cross > 0; };
  const put = (w, x, y, d) => { for (let i = 0; i < w.length; i++) cells.set(key(d ? x : x + i, d ? y + i : y), w[i]); placed.push({ w, x, y, d }); };
  const bounds = () => { const xs = [...cells.keys()].map(k => +k.split(',')[0]), ys = [...cells.keys()].map(k => +k.split(',')[1]); return { w: Math.max(...xs) - Math.min(...xs) + 1, h: Math.max(...ys) - Math.min(...ys) + 1, x0: Math.min(...xs), y0: Math.min(...ys) }; };
  const left = []; put(words[0], 0, 0, 0);
  for (const w of words.slice(1)) { let done = false; const opts = []; for (const p of placed) for (let i = 0; i < p.w.length; i++) for (let j = 0; j < w.length; j++) { if (p.w[i] !== w[j]) continue; const d = p.d ? 0 : 1; const x = p.d ? p.x - j : p.x + i, y = p.d ? p.y + i : p.y - j; if (canPlace(w, x, y, d)) opts.push({ x, y, d }); } for (const o of opts) { const snap = new Map(cells); put(w, o.x, o.y, o.d); const b = bounds(); if (b.w <= 8 && b.h <= 9) { done = true; break; } cells.clear(); for (const [k, v] of snap) cells.set(k, v); placed.pop(); } if (!done) left.push(w); }
  const b = bounds(); for (const p of placed) { p.x -= b.x0; p.y -= b.y0; } return { placed, left, w: b.w, h: b.h };
}
const used = new Set(); const CORONA = [];
for (const seed of seeds.sort()) {
  const letters = seed.split('').sort().join(''); if (used.has(letters)) continue;
  const ws = [...vocab].filter(([w]) => w.length >= 3 && w.length <= letters.length && canMake(w, letters)).map(([w, e]) => ({ w, e }));
  const good = ws.filter(x => x.e.r <= 1); if (good.length < 6 || good.length > 40) continue;
  good.sort((a, b) => a.e.r - b.e.r || b.w.length - a.w.length);
  const gridWords = [seed, ...good.filter(x => x.w !== seed).map(x => x.w)].slice(0, 12);
  const L = layout(gridWords); if (L.placed.length < 5) continue;
  const inGrid = new Set(L.placed.map(p => p.w)); const bonus = ws.filter(x => !inGrid.has(x.w)).map(x => x.w);
  const dict = {}; for (const x of ws) dict[x.w] = [x.e.hw, x.e.g.slice(0, 50)];
  used.add(letters); CORONA.push({ letters: seed.split('').sort(() => Math.random() - .5).join(''), seed, w: L.w, h: L.h, grid: L.placed, bonus, dict });
  if (CORONA.length >= 40) break;
}
CORONA.sort((a, b) => a.grid.length - b.grid.length);
console.log('corona', CORONA.length, CORONA.slice(0, 6).map(c => c.seed + '(' + c.grid.map(g => g.w).join(',') + ')').join(' '));
fs.writeFileSync(path.join(__dirname, '../content/games.js'), `/* Generated by build/make_games.js. VERBA: five-letter answers [form, headword, gloss]. CORONA: letter-ring crossword puzzles. */\nvar VERBA = ${JSON.stringify(VERBA)};\nvar CORONA = ${JSON.stringify(CORONA)};\n`);
