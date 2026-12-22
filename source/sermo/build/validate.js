#!/usr/bin/env node
/* Validate Sermo course packs and dump merged JSON for the audio pipeline.
   usage: node source/sermo/build/validate.js [code ...]   (no code = every course in the registry) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../../..');
const APP = path.join(ROOT, 'sermo');
const OUT = path.join(__dirname, 'out');

function loadRegistry() {
  const sb = { SERMO: {} };
  vm.runInNewContext(fs.readFileSync(path.join(APP, 'courses/index.js'), 'utf8'), sb, { filename: 'courses/index.js' });
  return sb.SERMO.registry || [];
}
function loadCourse(entry) {
  const data = { course: null, units: [], scripts: {}, vocab: [] };
  const SERMO = {
    defineCourse(c) { if (data.course) throw new Error('defineCourse called twice'); data.course = c; },
    addUnits(code, units) { if (!data.course) throw new Error('addUnits before defineCourse'); if (code !== data.course.code) throw new Error(`addUnits for '${code}' inside course '${data.course.code}'`); data.units.push(...units); },
    defineScript(s) { data.scripts[s.id] = s; },
    addVocab(code, sets) { if (!data.course || code !== data.course.code) throw new Error(`addVocab for '${code}' inside course '${data.course && data.course.code}'`); data.vocab.push(...sets); },
  };
  const sb = { SERMO };
  for (const f of entry.files) {
    const p = path.join(APP, f);
    if (!fs.existsSync(p)) throw new Error(`missing file ${f}`);
    vm.runInNewContext(fs.readFileSync(p, 'utf8'), sb, { filename: f });
  }
  if (data.course && data.course.script && data.course.script !== 'latin') {
    const sp = path.join(APP, 'scripts', data.course.script + '.js');
    if (!fs.existsSync(sp)) throw new Error(`script pack sermo/scripts/${data.course.script}.js not found`);
    vm.runInNewContext(fs.readFileSync(sp, 'utf8'), sb, { filename: 'scripts/' + data.course.script + '.js' });
  }
  return data;
}
const POS = new Set(['n', 'v', 'adj', 'adv', 'pron', 'prep', 'conj', 'num', 'intj', 'det', 'phrase', 'part']);
const GENDER = new Set(['m', 'f', 'n', 'mf', 'pl']);
const norm = s => String(s).normalize('NFC').toLowerCase().replace(/ё/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/\u0001/g, 'ё').replace(/\s+/g, ' ').trim();
const tokens = s => String(s).normalize('NFC').split(/[\s]+/).map(t => t.replace(/^[«»"„“”‘’'¿¡(\[]+|[«»"„“”‘’'.,;:!?)\]…]+$/g, '')).filter(Boolean);

function validate(entry) {
  const errors = [], warns = [];
  const E = m => errors.push(m), W = m => warns.push(m);
  let data;
  try { data = loadCourse(entry); } catch (e) { return { errors: [e.message], warns, stats: null, data: null }; }
  const c = data.course;
  if (!c) return { errors: ['no defineCourse'], warns, stats: null, data: null };
  for (const k of ['code', 'name', 'nativeName', 'emblem', 'script', 'locale', 'voices', 'levels']) if (c[k] == null) E(`course.${k} missing`);
  if (c.code !== entry.code) E(`course.code '${c.code}' differs from registry '${entry.code}'`);
  if (!Array.isArray(c.voices) || c.voices.length < 1) E('course.voices must list at least one neural voice');
  if (!Array.isArray(c.chars)) W('course.chars missing (special-character keys)');
  const levelIds = new Set((c.levels || []).map(l => l.id));
  if (c.display && !c.display.showField) E('course.display.showField missing');
  const showField = c.display && c.display.showField;
  const itemIds = new Map(), l2s = new Map(), unitIds = new Set(), gramIds = new Set(), sentIds = new Set();
  const stats = { units: 0, items: 0, sentences: 0, grammar: 0, dialogueLines: 0, perLevel: {}, forms: 0, withAlt1: 0, withGap: 0 };
  const seenItemsSoFar = new Set();
  data.units.forEach((u, ui) => {
    const where = `unit ${u.id || '#' + ui}`;
    for (const k of ['id', 'level', 'title', 'intro', 'grammar', 'items', 'sentences']) if (u[k] == null) E(`${where}: ${k} missing`);
    if (unitIds.has(u.id)) E(`${where}: duplicate unit id`); unitIds.add(u.id);
    if (!levelIds.has(u.level)) E(`${where}: level '${u.level}' not in course.levels`);
    if (u.id && !u.id.startsWith(c.code + '.')) E(`${where}: id must start with '${c.code}.'`);
    stats.units++; stats.perLevel[u.level] = stats.perLevel[u.level] || { units: 0, items: 0, sentences: 0 }; stats.perLevel[u.level].units++;
    for (const g of u.grammar || []) {
      if (!g.id || !g.title || !g.body) E(`${where}: grammar note needs id, title, body`);
      if (gramIds.has(g.id)) E(`${where}: duplicate grammar id ${g.id}`); gramIds.add(g.id); stats.grammar++;
      if (g.body && g.body.length > 2500) W(`${where}: grammar ${g.id} is long (${g.body.length} chars)`);
      if (g.checks != null) {
        if (!Array.isArray(g.checks)) E(`${where}: grammar ${g.id} checks must be an array`);
        else g.checks.forEach((ck, ci) => {
          const w = `${where} grammar ${g.id} check ${ci + 1}`;
          if (!ck || !ck.q || !Array.isArray(ck.options)) return E(`${w}: needs q and options`);
          if (ck.options.length < 2 || ck.options.length > 3) E(`${w}: 2 or 3 options, not ${ck.options.length}`);
          if (!(Number.isInteger(ck.answer) && ck.answer >= 0 && ck.answer < ck.options.length)) E(`${w}: answer must index options`);
          if (!ck.why) W(`${w}: no why`);
          if (new Set(ck.options.map(o => norm(o))).size !== ck.options.length) E(`${w}: duplicate options`);
          stats.checks = (stats.checks || 0) + 1;
        });
      }
    }
    if ((u.grammar || []).length === 0) W(`${where}: no grammar note`);
    const unitItemIds = [];
    for (const it of u.items || []) {
      const w = `${where} item ${it.id || JSON.stringify(it).slice(0, 40)}`;
      for (const k of ['id', 'l2', 'l1', 'pos']) if (it[k] == null || it[k] === '') E(`${w}: ${k} missing`);
      if (it.id && !it.id.startsWith(c.code + '.')) E(`${w}: id must start with '${c.code}.'`);
      if (itemIds.has(it.id)) E(`${w}: duplicate item id`); itemIds.set(it.id, u.id); unitItemIds.push(it.id); seenItemsSoFar.add(it.id);
      if (it.pos && !POS.has(it.pos)) E(`${w}: unknown pos '${it.pos}'`);
      if (it.gender && !GENDER.has(it.gender)) E(`${w}: unknown gender '${it.gender}'`);
      if (it.pos === 'n' && !it.gender && c.code !== 'la' && c.code !== 'ru') W(`${w}: noun without gender`);
      if (it.l2) { const k = norm(it.l2); if (l2s.has(k)) W(`${w}: l2 '${it.l2}' duplicates item ${l2s.get(k)}`); else l2s.set(k, it.id); }
      if (showField && !it[showField]) E(`${w}: ${showField} missing (display form)`);
      if (showField && it[showField] && norm(it[showField]).replace(/[́]/g, '') !== norm(it.l2)) {
        const a = norm(it[showField]).replace(/[^a-zа-яё ]/g, ''), b = norm(it.l2).replace(/[^a-zа-яё ]/g, '');
        if (a !== b) W(`${w}: ${showField} '${it[showField]}' does not match l2 '${it.l2}' once marks are stripped`);
      }
      if (it.forms) { if (typeof it.forms !== 'object') E(`${w}: forms must be an object`); else stats.forms++; }
      for (const k of ['alt1', 'alt2', 'tags']) if (it[k] && !Array.isArray(it[k])) E(`${w}: ${k} must be an array`);
      stats.items++; stats.perLevel[u.level].items++;
    }
    const used = new Set();
    for (const s of u.sentences || []) {
      const w = `${where} sentence ${s.id || JSON.stringify(s).slice(0, 40)}`;
      for (const k of ['id', 'l2', 'l1', 'words']) if (s[k] == null || s[k] === '') E(`${w}: ${k} missing`);
      if (s.id && u.id && !s.id.startsWith(u.id + '.')) E(`${w}: id must start with '${u.id}.'`);
      if (sentIds.has(s.id)) E(`${w}: duplicate sentence id`); sentIds.add(s.id);
      if (!Array.isArray(s.words) || s.words.length === 0) E(`${w}: words must list at least one item id`);
      else for (const id of s.words) { if (!seenItemsSoFar.has(id)) E(`${w}: words refers to unknown or later item '${id}'`); used.add(id); }
      if (s.gap) { if (!tokens(s.l2).some(t => t === s.gap) && !s.l2.includes(s.gap)) E(`${w}: gap '${s.gap}' not found in l2`); else stats.withGap++; }
      if (s.grammar && !gramIds.has(s.grammar)) E(`${w}: grammar '${s.grammar}' unknown (must be in this or an earlier unit)`);
      if (showField && !s[showField]) E(`${w}: ${showField} missing (display form)`);
      if (s.alt1 && s.alt1.length) stats.withAlt1++;
      for (const k of ['alt1', 'alt2']) if (s[k] && !Array.isArray(s[k])) E(`${w}: ${k} must be an array`);
      if (s.l2 && tokens(s.l2).length > 30) W(`${w}: very long sentence (${tokens(s.l2).length} words)`);
      stats.sentences++; stats.perLevel[u.level].sentences++;
    }
    for (const id of unitItemIds) if (!used.has(id)) W(`${where}: item ${id} is not used by any sentence in its unit`);
    for (const d of u.dialogue || []) { if (!d.l2 || !d.l1) E(`${where}: dialogue line needs l2 and l1`); stats.dialogueLines++; }
    if ((u.items || []).length < 8) W(`${where}: only ${(u.items || []).length} items`);
    if ((u.sentences || []).length < 8) W(`${where}: only ${(u.sentences || []).length} sentences`);
  });
  /* Vocabulary builder sets (optional). */
  const vocabIds = new Set(), vocabL2 = new Map(); stats.vocabSets = 0; stats.vocabWords = 0;
  for (const v of data.vocab) {
    const where = `vocab set ${v.id || '?'}`;
    for (const k of ['id', 'title', 'words']) if (v[k] == null) E(`${where}: ${k} missing`);
    if (v.id && !v.id.startsWith(c.code + '.v.')) E(`${where}: id must start with '${c.code}.v.'`);
    if (vocabIds.has(v.id)) E(`${where}: duplicate set id`); vocabIds.add(v.id); stats.vocabSets++;
    if (!Array.isArray(v.words) || v.words.length < 12) W(`${where}: only ${(v.words || []).length} words`);
    for (const it of v.words || []) {
      const w = `${where} word ${it.id || JSON.stringify(it).slice(0, 40)}`;
      for (const k of ['id', 'l2', 'l1', 'pos']) if (it[k] == null || it[k] === '') E(`${w}: ${k} missing`);
      if (it.id && !it.id.startsWith(c.code + '.v.')) E(`${w}: id must start with '${c.code}.v.'`);
      if (vocabIds.has(it.id) || itemIds.has(it.id)) E(`${w}: duplicate id`); vocabIds.add(it.id);
      if (it.pos && !POS.has(it.pos)) E(`${w}: unknown pos '${it.pos}'`);
      if (it.gender && !GENDER.has(it.gender)) E(`${w}: unknown gender '${it.gender}'`);
      if (showField && !it[showField]) E(`${w}: ${showField} missing (display form)`);
      if (it.l2) { const k = norm(it.l2); if (vocabL2.has(k)) W(`${w}: l2 '${it.l2}' duplicates vocab word ${vocabL2.get(k)}`); else vocabL2.set(k, it.id); }
      stats.vocabWords++;
    }
  }
  for (const lid of levelIds) if (!stats.perLevel[lid]) W(`level ${lid} has no units`);
  if (c.script !== 'latin') {
    const sp = data.scripts[c.script];
    if (!sp) E(`script pack ${c.script} not loaded`);
    else { if (!Array.isArray(sp.letters) || sp.letters.length < 5) E('script pack needs letters[]'); if (!sp.translit) W('script pack has no translit map'); }
  }
  return { errors, warns, stats, data };
}

function main() {
  const reg = loadRegistry();
  const want = process.argv.slice(2);
  const entries = want.length ? reg.filter(r => want.includes(r.code)) : reg;
  if (!entries.length) { console.error('no matching courses in sermo/courses/index.js'); process.exit(2); }
  let bad = 0;
  fs.mkdirSync(OUT, { recursive: true });
  for (const entry of entries) {
    const r = validate(entry);
    console.log(`\n== ${entry.code} (${entry.name}) ==`);
    if (r.stats) {
      const s = r.stats;
      console.log(`${s.units} units, ${s.items} items (${s.forms} with forms), ${s.sentences} sentences (${s.withAlt1} with alt1, ${s.withGap} with gap), ${s.grammar} grammar notes, ${s.dialogueLines} dialogue lines`);
      for (const [l, v] of Object.entries(s.perLevel)) console.log(`  ${l}: ${v.units} units, ${v.items} items, ${v.sentences} sentences`);
      if (s.vocabSets) console.log(`  vocabulary builder: ${s.vocabSets} sets, ${s.vocabWords} words`);
      if (s.checks) console.log(`  grammar checks: ${s.checks} questions under ${s.grammar} notes`);
    }
    for (const w of r.warns.slice(0, 60)) console.log('  warn: ' + w);
    if (r.warns.length > 60) console.log(`  ... ${r.warns.length - 60} more warnings`);
    for (const e of r.errors.slice(0, 80)) console.log('  ERROR: ' + e);
    if (r.errors.length > 80) console.log(`  ... ${r.errors.length - 80} more errors`);
    if (r.errors.length) bad++;
    else if (r.data) fs.writeFileSync(path.join(OUT, entry.code + '.json'), JSON.stringify({ course: r.data.course, units: r.data.units, vocab: r.data.vocab }));
  }
  console.log(bad ? `\n${bad} course(s) with errors` : '\nall courses valid');
  process.exit(bad ? 1 : 0);
}
main();
