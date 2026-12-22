/* Exercise generation: lessons for a unit, reviews of due cards, weak-word practice, placement,
   script learning. Everything is derived from the course data + the learner's cards. */
(function (root) {
  'use strict';
  const F = root.FSRS;
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[rnd(a.length)];
  const uniq = a => Array.from(new Set(a));
  const stripMarks = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
  const tokens = s => String(s || '').normalize('NFC').split(/\s+/).map(t => t.replace(/^[«»"„“”‘’(\[¿¡]+|[«»"„“”‘’.,;:!?)\]…]+$/g, '')).filter(Boolean);
  const keyItem = id => 'i:' + id, keySent = id => 's:' + id, keyForm = id => 'f:' + id, keyVocab = id => 'v:' + id;
  const keyOf = x => x.set ? keyVocab(x.id) : keyItem(x.id);   // vocabulary-builder words carry .set
  const card = (P, k) => P.cards[k];
  const reps = (P, k) => (P.cards[k] && P.cards[k].reps) || 0;
  const glossList = l1 => uniq(String(l1 || '').split(/\s*;\s*/).filter(Boolean).flatMap(g => { const noParen = g.replace(/\s*\([^)]*\)/g, '').trim(); return noParen && noParen !== g ? [g, noParen] : [g]; }));
  const itemAccepted1 = it => uniq(glossList(it.l1).concat(it.alt1 || []));
  const itemAccepted2 = (C, it) => uniq([it.l2].concat(C.disp(it) !== it.l2 ? [C.disp(it)] : [], it.alt2 || []));
  const sentAccepted1 = s => uniq([s.l1].concat(s.alt1 || []));
  const sentAccepted2 = (C, s) => uniq([s.l2].concat(C.disp(s) !== s.l2 ? [C.disp(s)] : [], s.alt2 || []));

  /* ---- distractors ---- */
  function itemDistractors(C, it, n) {
    if (it.set) return vocabDistractors(C, it, n);
    const same = x => x.id !== it.id && stripMarks(x.l2).toLowerCase() !== stripMarks(it.l2).toLowerCase() && glossList(x.l1)[0] !== glossList(it.l1)[0];
    const unit = C.unitById[it.unit]; const ui = unit ? unit.index : 0;
    const near = C.units.filter(u => Math.abs(u.index - ui) <= 2).flatMap(u => u.items);
    // Tiers in priority order; all are concatenated because the dedupe below may discard candidates
    // whose gloss or form coincides (e.g. dir/euch both glossed 'you').
    const t1 = shuffle(near.filter(x => same(x) && x.pos === it.pos && (it.pos !== 'n' || !it.gender || x.gender === it.gender)));
    const t2 = shuffle(near.filter(x => same(x) && x.pos === it.pos && !t1.includes(x)));
    const t3 = shuffle(C.itemList.filter(x => same(x) && x.pos === it.pos && !near.includes(x)));
    const t4 = shuffle(C.itemList.filter(x => same(x) && x.pos !== it.pos));
    const pool = t1.concat(t2, t3, t4);
    const seen1 = new Set([glossList(it.l1)[0].toLowerCase()]), seen2 = new Set([it.l2.toLowerCase()]), out = [];
    for (const x of pool) { const g = glossList(x.l1)[0].toLowerCase(); if (seen1.has(g) || seen2.has(x.l2.toLowerCase())) continue; seen1.add(g); seen2.add(x.l2.toLowerCase()); out.push(x); if (out.length >= n) break; }
    return out;
  }
  function vocabDistractors(C, it, n) {
    const same = x => x.id !== it.id && stripMarks(x.l2).toLowerCase() !== stripMarks(it.l2).toLowerCase() && glossList(x.l1)[0].toLowerCase() !== glossList(it.l1)[0].toLowerCase();
    const set = C.vocabById[it.set]; const own = (set ? set.words : []).filter(same);
    const all = Object.values(C.vocabWords).filter(x => same(x) && !own.includes(x));
    const pool = shuffle(own.filter(x => x.pos === it.pos)).concat(shuffle(own.filter(x => x.pos !== it.pos)), shuffle(all.filter(x => x.pos === it.pos)), shuffle(all));
    const seen1 = new Set([glossList(it.l1)[0].toLowerCase()]), seen2 = new Set([it.l2.toLowerCase()]), out = [];
    for (const x of pool) { const g = glossList(x.l1)[0].toLowerCase(); if (seen1.has(g) || seen2.has(x.l2.toLowerCase())) continue; seen1.add(g); seen2.add(x.l2.toLowerCase()); out.push(x); if (out.length >= n) break; }
    return out;
  }
  function tokenDistractors(C, s, n) {
    const have = new Set(tokens(C.disp(s)).map(t => t.toLowerCase()));
    const unit = C.unitById[s.unit]; const near = C.units.filter(u => Math.abs(u.index - unit.index) <= 1).flatMap(u => u.sentences);
    const cand = shuffle(uniq(near.flatMap(x => tokens(C.disp(x))).filter(t => !have.has(t.toLowerCase()) && t.length > 1)));
    return cand.slice(0, n);
  }

  /* ---- exercise constructors ---- */
  function exMeet(C, it) { return { type: 'meet', key: keyOf(it), item: it, prompt: C.disp(it), tts: it.l2, l1: it.l1 }; }
  function exMcL2L1(C, it) { const d = itemDistractors(C, it, 3); return { type: 'mc', key: keyOf(it), item: it, dir: 'l1', prompt: C.disp(it), tts: it.l2, choices: shuffle([it].concat(d)).map(x => ({ text: glossList(x.l1)[0], ok: x.id === it.id })), accepted: itemAccepted1(it) }; }
  function exMcL1L2(C, it) { const d = itemDistractors(C, it, 3); return { type: 'mc', key: keyOf(it), item: it, dir: 'l2', prompt: glossList(it.l1)[0], choices: shuffle([it].concat(d)).map(x => ({ text: C.disp(x), tts: x.l2, ok: x.id === it.id })), accepted: itemAccepted2(C, it) }; }
  function exTypeL2(C, it) { return { type: 'type', key: keyOf(it), item: it, dir: 'l2', prompt: it.l1, hint: it.pos === 'n' && it.gender ? null : null, accepted: itemAccepted2(C, it), answerTts: it.l2 }; }
  function exTypeL1(C, it) { return { type: 'type', key: keyOf(it), item: it, dir: 'l1', prompt: C.disp(it), tts: it.l2, accepted: itemAccepted1(it) }; }
  function exListenType(C, x, isSent) { return { type: 'listen', key: isSent ? keySent(x.id) : keyOf(x), item: isSent ? null : x, sentence: isSent ? x : null, dir: 'l2', tts: x.l2, accepted: uniq([x.l2, C.disp(x)]), reveal: C.disp(x), l1: x.l1 }; }
  function exListenMc(C, it) { const d = itemDistractors(C, it, 3); return { type: 'mc', key: keyOf(it), item: it, dir: 'l1', listenOnly: true, tts: it.l2, prompt: '', choices: shuffle([it].concat(d)).map(x => ({ text: glossList(x.l1)[0], ok: x.id === it.id })), accepted: itemAccepted1(it), reveal: C.disp(it) }; }
  function exTranslateL1(C, s) { return { type: 'type', key: keySent(s.id), sentence: s, dir: 'l1', prompt: C.disp(s), tts: s.l2, accepted: sentAccepted1(s), long: true }; }
  function exTranslateL2(C, s) { return { type: 'type', key: keySent(s.id), sentence: s, dir: 'l2', prompt: s.l1, accepted: sentAccepted2(C, s), long: true, answerTts: s.l2 }; }
  function exBuild(C, s) { const t = tokens(C.disp(s)); return { type: 'build', key: keySent(s.id), sentence: s, dir: 'l2', prompt: s.l1, tiles: shuffle(t.concat(tokenDistractors(C, s, Math.min(4, Math.max(2, Math.round(t.length / 2)))))), answer: t, accepted: sentAccepted2(C, s), answerTts: s.l2 }; }
  function gapFor(C, s) {
    const disp = C.disp(s); const toks = tokens(disp);
    if (s.gap) { const g = toks.find(t => stripMarks(t).toLowerCase() === stripMarks(s.gap).toLowerCase()) || toks.find(t => stripMarks(t).toLowerCase().includes(stripMarks(s.gap).toLowerCase())); if (g) return g; }
    for (const w of s.words || []) { const it = C.items[w]; if (!it) continue; const forms = Object.values(it.forms || {}).concat([it.l2, C.disp(it)]).flatMap(f => tokens(f)); const hit = toks.find(t => forms.some(f => stripMarks(f).toLowerCase() === stripMarks(t).toLowerCase())); if (hit) return hit; }
    return toks.slice().sort((a, b) => b.length - a.length)[0];
  }
  function exCloze(C, s, mc) {
    const gap = gapFor(C, s); const disp = C.disp(s); const toks = disp.split(/(\s+)/);
    let done = false; const masked = toks.map(t => { if (done) return t; const core = t.replace(/^[«»"„“”‘’(\[¿¡]+|[«»"„“”‘’.,;:!?)\]…]+$/g, ''); if (core === gap) { done = true; return t.replace(core, '____'); } return t; }).join('');
    const ex = { type: 'cloze', key: keySent(s.id), sentence: s, dir: 'l2', prompt: masked, l1: s.l1, hint: s.gapHint || null, gap, accepted: [gap], answerTts: s.l2, full: disp };
    if (mc) {
      const it = (s.words || []).map(w => C.items[w]).find(it => it && it.forms && Object.values(it.forms).some(f => stripMarks(f).toLowerCase() === stripMarks(gap).toLowerCase()));
      let others = it ? uniq(Object.values(it.forms).flatMap(f => tokens(f)).filter(f => stripMarks(f).toLowerCase() !== stripMarks(gap).toLowerCase())) : [];
      if (others.length < 3) others = uniq(others.concat(tokenDistractors(C, s, 8))).filter(f => stripMarks(f).toLowerCase() !== stripMarks(gap).toLowerCase());
      if (others.length >= 3) { ex.type = 'clozemc'; ex.choices = shuffle([gap].concat(shuffle(others).slice(0, 3))).map(t => ({ text: t, ok: t === gap })); }
    }
    return ex;
  }
  function exForm(C, it, label) { const labels = Object.keys(it.forms || {}); if (!labels.length) return null; label = label || pick(labels); return { type: 'type', key: keyForm(it.id), item: it, dir: 'l2', form: true, prompt: C.disp(it), sub: (it.formsTitle ? it.formsTitle + ' · ' : '') + label, accepted: [it.forms[label]], l1: it.l1, answerTts: it.forms[label], tts: null }; }
  function exSpeak(C, s) { return { type: 'speak', key: keySent(s.id), sentence: s, tts: s.l2 }; }
  function exMatch(C, items) { return { type: 'match', key: null, keys: items.map(i => keyOf(i)), pairs: items.map(i => ({ id: i.id, l2: C.disp(i), tts: i.l2, l1: glossList(i.l1)[0] })) }; }
  function exRead(C, u) { return { type: 'read', key: null, unit: u, lines: u.dialogue, title: u.title }; }

  /* Choose an exercise for a card given how often it has been seen. opts.easier forces a recognition task. */
  function forCard(C, P, S, k, opts) {
    opts = opts || {}; const [kind, id] = [k.slice(0, 1), k.slice(2)]; const n = reps(P, k); const bank = S.inputMode === 'bank';
    if (kind === 'i') {
      const it = C.items[id]; if (!it) return null;
      if (opts.easier) return pick([exMcL2L1, exMcL1L2])(C, it);
      if (n === 0) return exMcL2L1(C, it);
      if (n === 1) return bank ? exMcL1L2(C, it) : exTypeL2(C, it);
      const r = Math.random();
      if (r < 0.45) return bank ? exMcL1L2(C, it) : exTypeL2(C, it);
      if (r < 0.65) return bank ? exListenMc(C, it) : exListenType(C, it, false);
      if (r < 0.8) return bank ? exMcL2L1(C, it) : exTypeL1(C, it);
      if (r < 0.9 && it.forms && !bank) return exForm(C, it);
      return exMcL2L1(C, it);
    }
    if (kind === 's') {
      const s = C.sentences[id]; if (!s) return null; const len = tokens(s.l2).length;
      if (opts.easier) return exBuild(C, s);
      if (n === 0) return firstSight(C, S, s);
      if (n === 1) return bank ? exBuild(C, s) : (Math.random() < 0.5 ? exBuild(C, s) : exCloze(C, s, true));
      const r = Math.random();
      if (bank) { if (r < 0.5) return exBuild(C, s); if (r < 0.75) return exCloze(C, s, true); if (r < 0.9) return exCloze(C, s, false); return exTranslateL1(C, s); }
      if (r < 0.4) return exTranslateL2(C, s);
      if (r < 0.7) return exCloze(C, s, Math.random() < 0.35);
      if (r < 0.85 && len <= 12) return exListenType(C, s, true);
      return exTranslateL1(C, s);
    }
    if (kind === 'f') { const it = C.items[id]; return it ? exForm(C, it) : null; }
    if (kind === 'v') {
      const it = C.vocabWords[id]; if (!it) return null;
      if (n === 0) return exMcL2L1(C, it);
      if (n === 1) return exMcL1L2(C, it);
      const r = Math.random();
      if (r < 0.35) return exMcL1L2(C, it);
      if (r < 0.6) return exListenMc(C, it);
      if (r < 0.75 && !bank) return exTypeL2(C, it);
      return exMcL2L1(C, it);
    }
    return null;
  }

  /* first meeting with a sentence: read it and give the English (typing) or fill its gap from choices (tapping) */
  function firstSight(C, S, s) { return S.inputMode === 'bank' ? exCloze(C, s, true) : exTranslateL1(C, s); }

  /* ---- lesson for a unit ----
     Sentence-driven: walk the unit's sentences in order; before a sentence, introduce the unit's new
     words it needs (in small batches: card, recognition), then the sentence itself; typed production of
     each batch follows a few steps later. Words from earlier units count as met. */
  function lesson(C, P, S, unit, dueElsewhere) {
    const L = S.lessonLength || 20; const steps = [];
    const unitItems = new Set(unit.items.map(it => it.id));
    const metSet = new Set(C.itemList.filter(it => reps(P, keyItem(it.id)) > 0 || !unitItems.has(it.id)).map(it => it.id));
    const pending = unit.items.filter(it => !metSet.has(it.id) && !(card(P, keyItem(it.id)) || {}).suspended);
    const bank = S.inputMode === 'bank';
    const produce = it => bank ? exMcL1L2(C, it) : exTypeL2(C, it);
    let batch = []; const later = []; // items awaiting their production step
    const flushBatch = () => {
      if (!batch.length) return;
      if (S.introStyle !== 'inline') for (const it of batch) steps.push(exMeet(C, it));
      for (const it of shuffle(batch)) steps.push(exMcL2L1(C, it));
      later.push(...batch); batch = [];
    };
    const flushLater = () => { for (const it of shuffle(later)) steps.push(produce(it)); later.length = 0; };
    const sentenceStep = s => { const n = reps(P, keySent(s.id)); return n === 0 ? firstSight(C, S, s) : forCard(C, P, S, keySent(s.id)); };
    const usedSent = new Set();
    for (const s of unit.sentences) {
      if (steps.length >= L && pending.length === 0) break;
      const need = (s.words || []).filter(w => unitItems.has(w) && !metSet.has(w) && pending.includes(C.items[w]));
      for (const w of need) { const it = C.items[w]; batch.push(it); metSet.add(w); pending.splice(pending.indexOf(it), 1); if (batch.length >= 4) flushBatch(); }
      if (need.length) flushBatch();
      if (later.length >= 4) flushLater();
      // a sentence needs every unit word met and is skipped (for now) if the lesson is already full of new material
      if ((s.words || []).every(w => metSet.has(w) || !C.items[w])) { steps.push(sentenceStep(s)); usedSent.add(s.id); }
      if (steps.length >= L && later.length === 0) break;
      if (steps.length >= L * 1.3) break;
    }
    flushBatch(); flushLater();
    // if there was nothing new, this is practice: already-met words and sentences of the unit, weakest first
    if (steps.length < L) {
      const rest = unit.sentences.filter(s => !usedSent.has(s.id) && (s.words || []).every(w => metSet.has(w) || !C.items[w]));
      for (const s of rest) { if (steps.length >= L) break; steps.push(sentenceStep(s)); usedSent.add(s.id); }
    }
    if (steps.length < L) {
      const pool = unit.items.filter(it => metSet.has(it.id) && !(card(P, keyItem(it.id)) || {}).suspended).map(it => [it, F.weakness(card(P, keyItem(it.id)) || {}, Date.now()) + Math.random() * 0.5]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
      for (const it of pool) { if (steps.length >= L) break; steps.push(forCard(C, P, S, keyItem(it.id))); }
    }
    // a match round once enough words are in play; a reading pass when the unit's dialogue is unlocked
    const matchable = unit.items.filter(it => metSet.has(it.id));
    if (matchable.length >= 5 && steps.length >= 8) steps.splice(Math.min(steps.length - 1, Math.round(steps.length * 0.6)), 0, exMatch(C, shuffle(matchable).slice(0, 5)));
    if (unit.dialogue && unit.dialogue.length && !(P.units[unit.id] || {}).read && pending.length === 0 && unit.items.every(it => metSet.has(it.id))) steps.unshift(exRead(C, unit));
    // interleave due reviews from other units (bounded share), never before the first few steps
    const share = Math.min(S.reviewMix == null ? 0.3 : S.reviewMix, 0.5);
    if (dueElsewhere && dueElsewhere.length && share > 0) {
      const n = Math.min(dueElsewhere.length, Math.round(steps.length * share));
      const extra = dueElsewhere.slice(0, n).map(k => forCard(C, P, S, k)).filter(Boolean);
      for (const ex of extra) steps.splice(Math.max(3, rnd(steps.length - 2) + 2), 0, ex);
    }
    return withSpeaking(spread(steps.filter(Boolean)), C, S);
  }
  /* optional speaking practice: after every fourth sentence exercise, say that sentence aloud */
  function withSpeaking(steps, C, S) {
    if (!S.speaking) return steps; const out = []; let n = 0;
    for (const ex of steps) { out.push(ex); if (ex.sentence && ex.type !== 'speak' && ++n % 4 === 0) out.push(exSpeak(C, ex.sentence)); }
    return out;
  }

  /* ---- reviews ---- */
  function dueKeys(C, P, now) {
    now = now || Date.now();
    return Object.keys(P.cards).filter(k => F.isDue(P.cards[k], now) && exists(C, k)).sort((a, b) => P.cards[a].due - P.cards[b].due);
  }
  function exists(C, k) { const kind = k[0], id = k.slice(2); return kind === 's' ? !!C.sentences[id] : kind === 'v' ? !!C.vocabWords[id] : !!C.items[id]; }
  function review(C, P, S, n) {
    const keys = dueKeys(C, P); const chosen = keys.slice(0, n || S.lessonLength || 20);
    return withSpeaking(spread(chosen.map(k => forCard(C, P, S, k)).filter(Boolean)), C, S);
  }
  /* avoid the same card twice in a row */
  function spread(steps) { const out = steps.slice(); for (let i = 1; i < out.length; i++) if (out[i].key && out[i].key === out[i - 1].key) { const j = out.findIndex((x, idx) => idx > i && x.key !== out[i - 1].key); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; } return out; }

  /* ---- weak words ---- */
  function weakKeys(C, P, n) {
    const now = Date.now();
    return Object.keys(P.cards).filter(k => k[0] === 'i' && exists(C, k) && !P.cards[k].suspended && P.cards[k].state !== 0).map(k => [k, F.weakness(P.cards[k], now)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
  }
  function weak(C, P, S, n) {
    const L = n || S.lessonLength || 20; const ks = weakKeys(C, P, Math.ceil(L / 2)); const steps = [];
    for (const k of ks) {
      const it = C.items[k.slice(2)]; steps.push(forCard(C, P, S, k));
      const sents = (C.sentencesByItem[it.id] || []).map(id => C.sentences[id]);
      if (sents.length) { const s = pick(sents); steps.push(reps(P, keySent(s.id)) === 0 ? firstSight(C, S, s) : exCloze(C, s, S.inputMode === 'bank' || Math.random() < 0.3)); }
    }
    return spread(steps.filter(Boolean)).slice(0, L);
  }
  /* practise a unit regardless of due dates */
  function practice(C, P, S, unit, n) {
    const L = n || S.lessonLength || 20; const steps = [];
    const items = shuffle(unit.items.filter(it => !(card(P, keyItem(it.id)) || {}).suspended)); const sents = shuffle(unit.sentences);
    const metSet = new Set(C.itemList.filter(it => reps(P, keyItem(it.id)) > 0).map(it => it.id));
    let a = 0, b = 0;
    while (steps.length < L && (a < items.length || b < sents.length)) {
      if (a < items.length) { const it = items[a++]; steps.push(metSet.has(it.id) ? forCard(C, P, S, keyItem(it.id)) : exMcL2L1(C, it)); }
      if (b < sents.length && steps.length < L) { const s = sents[b++]; steps.push(reps(P, keySent(s.id)) === 0 ? firstSight(C, S, s) : forCard(C, P, S, keySent(s.id))); }
    }
    if (items.length >= 5) steps.splice(Math.min(steps.length, 5), 0, exMatch(C, items.slice(0, 5)));
    return withSpeaking(steps.filter(Boolean), C, S);
  }
  /* ---- vocabulary builder: one themed set, easy recognition exercises ----
     Due words of the set come first, then new words in batches of four: meet each, choose its meaning,
     then a matching grid; a second pass (meaning -> word) follows later in the session. */
  function vocabSet(C, P, S, set, n) {
    const L = n || S.lessonLength || 20; const now = Date.now();
    const words = set.words.filter(w => !(card(P, keyVocab(w.id)) || {}).suspended);
    const due = words.filter(w => { const c = card(P, keyVocab(w.id)); return c && c.state !== 0 && F.isDue(c, now); });
    const fresh = words.filter(w => reps(P, keyVocab(w.id)) === 0);
    const steps = [];
    for (const w of shuffle(due).slice(0, Math.max(4, Math.round(L * 0.4)))) steps.push(forCard(C, P, S, keyVocab(w.id)));
    const batches = []; const take = fresh.slice(0, Math.max(4, Math.ceil((L - steps.length) / 3)));
    for (let i = 0; i < take.length; i += 4) batches.push(take.slice(i, i + 4));
    for (const b of batches) {
      for (const w of b) steps.push(exMeet(C, w));
      let order = shuffle(b); if (order.length > 1 && order[0] === b[b.length - 1]) order = order.slice(1).concat(order[0]);   // do not quiz the word just met first
      for (const w of order) steps.push(exMcL2L1(C, w));
      if (b.length >= 3) steps.push(exMatch(C, b.length >= 4 ? b : b.concat(shuffle(words.filter(x => !b.includes(x))).slice(0, 4 - b.length))));
    }
    for (const b of batches) for (const w of shuffle(b)) steps.push(Math.random() < 0.6 ? exMcL1L2(C, w) : exListenMc(C, w));
    if (!steps.length) { // everything known and nothing due: a light refresher
      for (const w of shuffle(words).slice(0, L)) steps.push(forCard(C, P, S, keyVocab(w.id)));
    }
    return spread(steps.filter(Boolean));
  }
  function vocabDueKeys(C, P, now) { return dueKeys(C, P, now).filter(k => k[0] === 'v'); }
  function vocabReview(C, P, S, n) {
    const keys = vocabDueKeys(C, P).slice(0, n || S.lessonLength || 20);
    const steps = keys.map(k => forCard(C, P, S, k)).filter(Boolean);
    const ws = keys.map(k => C.vocabWords[k.slice(2)]).filter(Boolean);
    if (ws.length >= 5) steps.splice(Math.min(steps.length, 6), 0, exMatch(C, ws.slice(0, 5)));
    return spread(steps);
  }
  /* ---- placement: one batch per level ---- */
  function placementBatch(C, levelId) {
    const units = C.unitsByLevel[levelId] || []; if (!units.length) return [];
    const items = shuffle(units.flatMap(u => shuffle(u.items).slice(0, 2))).slice(0, 6);
    const sents = shuffle(units.flatMap(u => shuffle(u.sentences).slice(0, 1))).slice(0, 3);
    return shuffle(items.map(it => exTypeL2(C, it)).concat(sents.map(s => exTranslateL2(C, s))));
  }
  /* ---- script learning ---- */
  function scriptSteps(pack, voiceLang, n) {
    const letters = pack.letters || []; const steps = [];
    const soundOf = l => l.sound || l.roman || l.name;
    for (const l of shuffle(letters).slice(0, n || 20)) {
      const others = shuffle(letters.filter(x => x !== l)).slice(0, 3);
      const r = Math.random();
      if (r < 0.4) steps.push({ type: 'mc', key: null, dir: 'l1', prompt: l.ch + (l.lower && l.lower !== l.ch ? ' ' + l.lower : ''), script: true, choices: shuffle([l].concat(others)).map(x => ({ text: soundOf(x), ok: x === l })), accepted: [soundOf(l)], tts: l.example, lang: voiceLang });
      else if (r < 0.7 && l.roman) steps.push({ type: 'type', key: null, dir: 'roman', prompt: l.ch + (l.lower && l.lower !== l.ch ? ' ' + l.lower : ''), script: true, sub: 'Type the sound in Latin letters', accepted: [l.roman].concat(l.altRoman || []), tts: l.example, lang: voiceLang });
      else steps.push({ type: 'mc', key: null, dir: 'l2', prompt: '', listenOnly: true, script: true, tts: l.example, lang: voiceLang, choices: shuffle([l].concat(others)).map(x => ({ text: x.example, tts: x.example, ok: x === l })), accepted: [l.example], reveal: l.example + ' — ' + (l.exampleL1 || '') });
    }
    return steps;
  }
  /* ---- Listen mode: native-speaker sentences from Tatoeba, easiest first, skipping those done ---- */
  function listenSteps(data, P, n) {
    const L = P.listen || (P.listen = { done: {}, pos: 0 }); const rows = data.sentences || []; const steps = [];
    let i = Math.min(L.pos || 0, rows.length);
    const retry = Object.keys(L.done).filter(id => L.done[id] === 0).slice(-3);
    for (const id of retry) { const r = rows.find(x => String(x.id) === id); if (r) steps.push(listenEx(data, r)); }
    while (steps.length < n && i < rows.length) { const r = rows[i++]; if (L.done[r.id] != null) continue; steps.push(listenEx(data, r)); }
    L.pos = i; return steps;
  }
  function listenEx(data, r) { const u = data.audio.replace('{id}', r.id); return { type: 'listen', key: 't:' + r.id, dir: 'l2', tts: r.l2, audioUrl: u, accepted: [r.l2], reveal: r.l2, l1: r.l1, by: r.by, lic: r.lic, sentence: { l2: r.l2, l1: r.l1, id: 't' + r.id }, tatoeba: true }; }
  /* grade from verdict + timing */
  function grade(verdict, elapsedMs, ex, usedHint) {
    if (verdict === 'wrong') return 1;
    if (verdict === 'almost' || usedHint) return 2;
    const fast = ex.long || ex.type === 'build' ? 15000 : ex.type === 'mc' || ex.type === 'clozemc' ? 4000 : 7000;
    return elapsedMs < fast ? 3 : 3; // "easy" is reserved for the explicit "I know this" action
  }
  root.Gen = { lesson, review, weak, practice, placementBatch, scriptSteps, listenSteps, forCard, dueKeys, weakKeys, grade, tokens, glossList, keyItem, keySent, keyForm, keyVocab, vocabSet, vocabReview, vocabDueKeys, exMeet, exMatch, exRead, exCloze, exBuild, shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
