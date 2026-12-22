#!/usr/bin/env node
/* Engine checks against a real course: generation never throws, exercises are well-formed, FSRS and
   the checker behave. usage: node source/sermo/build/test_engine.js [code] */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../../..'); const APP = path.join(ROOT, 'sermo');
const code = process.argv[2] || 'it';
const g = { window: undefined, TextEncoder, console };
g.globalThis = g;
for (const f of ['engine/srs.js', 'engine/md.js', 'engine/check.js', 'engine/store.js', 'engine/audio.js', 'engine/course.js', 'engine/gen.js', 'courses/index.js']) vm.runInNewContext(fs.readFileSync(path.join(APP, f), 'utf8'), g, { filename: f });
const entry = g.SERMO.registry.find(r => r.code === code);
for (const f of entry.files) vm.runInNewContext(fs.readFileSync(path.join(APP, f), 'utf8'), g, { filename: f });
const raw = {}; // rebuild via index(): defineCourse stored data privately, so re-run files into a collector
const col = { course: null, units: [], vocab: [] };
const g2 = { SERMO: { defineCourse: c => col.course = c, addUnits: (c, u) => col.units.push(...u), addVocab: (c, v) => col.vocab.push(...v), defineScript: () => { } } };
for (const f of entry.files) vm.runInNewContext(fs.readFileSync(path.join(APP, f), 'utf8'), g2, { filename: f });
const C = g.SERMO.index(col.course, col.units, col.vocab);
const Gen = g.Gen, FSRS = g.FSRS, Check = g.Check;
let fails = 0; const ok = (cond, msg) => { if (!cond) { fails++; console.log('FAIL', msg); } };
const S = { lessonLength: 20, inputMode: 'type', introStyle: 'card', reviewMix: 0.3, retention: 0.9, speaking: false };
const P = { cards: {}, units: {}, days: {}, meta: {} };
const checkEx = (ex, where) => {
  ok(ex && ex.type, where + ': exercise has a type');
  if (!ex) return;
  if (ex.type === 'mc' || ex.type === 'clozemc') { ok(ex.choices && ex.choices.length === 4 && ex.choices.filter(c => c.ok).length === 1, where + ': 4 choices with one correct (' + ex.type + ')'); ok(new Set(ex.choices.map(c => c.text.toLowerCase())).size === 4, where + ': distinct choices ' + JSON.stringify(ex.choices.map(c => c.text))); }
  if (ex.type === 'type' || ex.type === 'listen' || ex.type === 'cloze') ok(ex.accepted && ex.accepted.length && ex.accepted.every(a => typeof a === 'string' && a.length), where + ': accepted answers');
  if (ex.type === 'build') ok(ex.tiles.length > ex.answer.length && ex.answer.every(t => ex.tiles.includes(t)), where + ': tiles contain the answer');
  if (ex.type === 'cloze') ok(ex.prompt.includes('____') && ex.full.includes(ex.gap), where + ': cloze gap present');
};
// 1. a fresh lesson on every unit, simulating correct answers so later units see met words
let typeCount = {};
for (const u of C.units) {
  const steps = Gen.lesson(C, P, S, u, Gen.dueKeys(C, P));
  ok(steps.length >= 10, 'unit ' + u.id + ' lesson has ' + steps.length + ' steps');
  steps.forEach((ex, i) => { checkEx(ex, u.id + '#' + i); typeCount[ex.type + (ex.sentence ? '/sent' : '')] = (typeCount[ex.type + (ex.sentence ? '/sent' : '')] || 0) + 1; if (ex.key) P.cards[ex.key] = FSRS.review(P.cards[ex.key] || FSRS.newCard(), 3); });
  // second lesson should move to production
  const steps2 = Gen.lesson(C, P, S, u, []); steps2.forEach((ex, i) => { checkEx(ex, u.id + ' second #' + i); if (ex.key) P.cards[ex.key] = FSRS.review(P.cards[ex.key] || FSRS.newCard(), 3); });
}
console.log('exercise types over all lessons:', typeCount);
// 1b. vocabulary builder sets: a fresh pass, then a pass with everything due
for (const set of C.vocab) {
  const steps = Gen.vocabSet(C, P, S, set);
  ok(steps.length >= 8, 'vocab set ' + set.id + ' has ' + steps.length + ' steps');
  steps.forEach((ex, i) => { checkEx(ex, set.id + '#' + i); ok(!ex.key || ex.key.startsWith('v:'), set.id + '#' + i + ': vocab key'); if (ex.key) P.cards[ex.key] = FSRS.review(P.cards[ex.key] || FSRS.newCard(), 3); if (ex.keys) for (const k of ex.keys) P.cards[k] = FSRS.review(P.cards[k] || FSRS.newCard(), 3); });
}
if (C.vocab.length) { for (const k of Object.keys(P.cards)) if (k[0] === 'v') P.cards[k].due = 0; const rv = Gen.vocabReview(C, P, S); ok(rv.length >= 5, 'vocab review has ' + rv.length + ' steps'); rv.forEach((ex, i) => checkEx(ex, 'vocabreview#' + i)); ok(Gen.review(C, P, S).some(ex => ex.key && ex.key[0] === 'v'), 'course review includes due vocabulary'); }
// 2. reviews, weak, practice, placement
for (const k in P.cards) P.cards[k].due -= 30 * FSRS.DAY;
const due = Gen.dueKeys(C, P); ok(due.length > 50, 'cards become due after 30 days: ' + due.length);
const rev = Gen.review(C, P, S, 20); ok(rev.length === 20, 'review of 20: ' + rev.length); rev.forEach((ex, i) => checkEx(ex, 'review#' + i));
for (let i = 0; i < 40; i++) { const k = 'i:' + C.itemList[i].id; P.cards[k] = FSRS.review(P.cards[k], 1); }
const weak = Gen.weak(C, P, S, 20); ok(weak.length >= 10, 'weak session: ' + weak.length); weak.forEach((ex, i) => checkEx(ex, 'weak#' + i));
const prac = Gen.practice(C, P, S, C.units[3], 20); ok(prac.length >= 15, 'practice: ' + prac.length); prac.forEach((ex, i) => checkEx(ex, 'practice#' + i));
for (const l of C.levels) { const b = Gen.placementBatch(C, l.id); ok(b.length >= 6, 'placement ' + l.id + ': ' + b.length); b.forEach((ex, i) => checkEx(ex, 'placement ' + l.id + '#' + i)); }
// 3. every sentence can be a cloze and a build; every item with forms can be a form drill
let clozeBad = 0;
for (const s of C.sentList) { const c = Gen.exCloze(C, s, false); if (!c.prompt.includes('____')) clozeBad++; const b = Gen.exBuild(C, s); if (!b.answer.length) clozeBad++; }
ok(clozeBad === 0, 'cloze/build on every sentence, bad: ' + clozeBad);
// 4. checker on the course's own data: every item l2 passes, every alt2 passes, every sentence alt2 passes
let bad = 0;
for (const it of C.itemList) { for (const a of [it.l2].concat(it.alt2 || [])) { const r = Check.compare(a, [it.l2].concat(it.alt2 || []), C.compare); if (r.verdict !== 'right') { bad++; if (bad < 5) console.log('  checker rejects', a, r); } } }
for (const s of C.sentList) { const r = Check.compare(s.l2, [s.l2], C.compare); if (r.verdict !== 'right') { bad++; if (bad < 8) console.log('  checker rejects sentence', s.l2, r); } const e = Check.compareEnglish(s.l1, [s.l1]); if (e.verdict !== 'right') { bad++; console.log('  english rejects', s.l1); } }
ok(bad === 0, 'checker accepts canonical answers, rejected: ' + bad);
// 5. FSRS sanity
let c = FSRS.newCard(1000); c = FSRS.review(c, 3, 1000); const i1 = (c.due - 1000) / FSRS.DAY; c = FSRS.review(c, 3, c.due); const i2 = (c.due - c.last) / FSRS.DAY; ok(i2 > i1, 'intervals grow: ' + i1.toFixed(1) + ' -> ' + i2.toFixed(1));
console.log(fails ? fails + ' failures' : 'engine ok'); process.exit(fails ? 1 : 0);
