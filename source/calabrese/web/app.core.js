/* Lessico Calabrese — app logic */
(function () {
  'use strict';
  const APP_BUILD = '__BUILD__';
  const $ = s => document.querySelector(s);
  const view = $('#view');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = (k, d) => { try { const v = localStorage.getItem('lc.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('lc.' + k, JSON.stringify(v)); } catch (e) { } };
  const S = { settings: Object.assign({ theme: 'calabria', font: 'mixed', fs: 16, abridge: true, clitics: true, lang: /^it/i.test(navigator.language || '') ? 'it' : 'en' }, load('settings', {})), history: load('history', []), favs: load('favs', []) };
  const norm = s => TM.norm(s || '');
  const strip = s => TM.strip(s || '');
  const loose = k => { k = k.replace(/x/g, 's').replace(/z/g, 's').replace(/ss/g, 's').replace(/'/g, ''); k = k.replace(/([bcdfglmnprstv])\1/g, '$1').replace(/j/g, 'i').replace(/ch/g, 'c').replace(/gh/g, 'g'); return k; };
  window.LX_LANG = S.settings.lang; const IT = () => S.settings.lang === 'it';
  const navStack = []; let searchTimer = null; const noteSearchHash = h => { if (navStack[navStack.length - 1] !== h) navStack.push(h); };
  // ---------------- data ----------------
  const mem = {};
  async function getJSON(path) { if (mem[path]) return mem[path]; const p = fetch(path).then(r => { if (!r.ok) throw new Error(path); return r.json(); }); mem[path] = p; try { return await p; } catch (e) { delete mem[path]; throw e; } }
  const Data = { meta: null, ready: null, letters: {} };
  Data.ready = getJSON('data/meta.json').then(m => { Data.meta = m; }).catch(() => { });
  const letterOf = s => { const c = norm(s)[0]; return c && /[a-z]/.test(c) ? c : '_'; };
  async function letter(L) { if (Data.letters[L]) return Data.letters[L]; const arr = await getJSON(`data/${L}.json`).catch(() => []); const map = new Map(); for (const e of arr) map.set(e.nk, e); const obj = { arr, map }; Data.letters[L] = obj; return obj; }
  async function lookup(nk) { if (!nk) return null; const { map } = await letter(letterOf(nk)); return map.get(nk) || null; }
  async function byId(id) { await Data.ready; const b = (Data.meta && Data.meta.bounds) || {}; for (const L in b) if (id >= b[L][0] && id <= b[L][1]) { const { arr } = await letter(L); return arr.find(e => e.id === id) || null; } return null; }
  async function looseMatches(nk) { const lk = await getJSON('data/loose.json').catch(() => ({})); const ids = lk[loose(nk)] || []; const out = []; for (const id of ids.slice(0, 12)) { const e = await byId(id); if (e && e.nk !== nk) out.push(e); } return out; }
  // compatibility shims used by the games code
  async function idxRecord(nk) { const e = await lookup(norm(nk)); return e ? [e.nk, e.hw, e.pos, gloss(e)] : null; }
  const CORE = { pos: { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', pron: 'pronoun', prep: 'preposition', conj: 'conjunction', intj: 'interjection', num: 'numeral', name: 'proper name', art: 'article', contr: 'contraction', phr: 'phrase' } };
  const gloss = e => IT() ? ((e.it && e.it[0]) || (e.en && e.en[0] && ('ingl. ' + e.en[0])) || '') : ((e.en && e.en[0]) || (e.it && e.it[0] && ('it. ' + e.it[0])) || '');
  const gloss2 = e => IT() ? (e.en && e.en[0] ? 'ingl. ' + e.en[0] : '') : (e.it && e.it[0] ? 'it. ' + e.it[0] : '');
  async function isKnownForm(w) { const nq = norm(w); if (await lookup(nq)) return true; for (const c of TM.analyze(nq)) { if (c.key !== nq) { const e = await lookup(norm(c.key)); if (e && (!c.pos || e.pos === c.pos || (c.pos === 'n' && e.pos === 'adj'))) return true; } } return false; }
  // ---------------- helpers ----------------
  const PACKS_ALL = typeof PACKS !== 'undefined' ? PACKS : {};
  const TI_EN = typeof TENSE_INFO !== 'undefined' ? TENSE_INFO : {}, FI_EN = typeof FORM_INFO !== 'undefined' ? FORM_INFO : {};
  const TI_IT = typeof TENSE_INFO_IT !== 'undefined' ? TENSE_INFO_IT : {}, FI_IT = typeof FORM_INFO_IT !== 'undefined' ? FORM_INFO_IT : {};
  const PK_IT = typeof PACKS_IT !== 'undefined' ? PACKS_IT : {}; const GR_IT = typeof GRAMMAR_IT !== 'undefined' ? GRAMMAR_IT : {}; const RD_IT = typeof READER_IT !== 'undefined' ? READER_IT : {};
  const tinfo = t => (IT() && TI_IT[t]) || TI_EN[t]; const finfo = k => (IT() && FI_IT[k]) || FI_EN[k];
  const packTitle = (id, pk) => (IT() && PK_IT[id] && PK_IT[id].title) || pk.title; const packIntro = (id, pk) => (IT() && PK_IT[id] && PK_IT[id].intro) || pk.intro;
  const packSent = (id, pk, t, i) => { const row = pk.s[t][i]; const tr = IT() && PK_IT[id] && PK_IT[id].s[t] ? PK_IT[id].s[t][i] : row[1]; return [row[0], tr]; };
  function toast(msg, ms) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => t.hidden = true, ms || 1800); }
  const POS_LABEL = e => { const p = T(CORE.pos[e.pos] || e.pos); const g = e.pos === 'n' && e.g ? T({ m: 'masculine', f: 'feminine', mf: 'masc./fem.' }[e.g]) : null; const cls = e.pos === 'v' && e.v ? (TM.IRR[e.nk.replace(/si$/, '')] ? T('irregular') : T({ 1: '1st conjugation (-ari)', 2: '2nd conjugation (-iri)', 3: '3rd conjugation (-ìri, with -isc-)', '3b': '3rd conjugation (-ìri)' }[e.v.cls] || '')) : null; return [p, g, cls].filter(Boolean).join(' · '); };
  const SRC_LABEL = { core: 'Calabria today', ml: 'Malara 1909', sc: 'Scerbo 1886', mz: 'Marzano 1928', scn: 'Sicilian (Wiktionary)', tr: 'English via Italian' };
  function packFor(e) { if (e.pos === 'v') { const base = e.nk.replace(/si$/, ''); const irr = TM.IRR[base]; if (/(ari|iri)si$/.test(e.nk) && !irr) return 'V-REFL'; if (irr) { const k = 'V-' + base.toUpperCase(); if (PACKS_ALL[k]) return k; } const cls = (irr && irr.cls) || (e.v && e.v.cls) || TM.classOf(base); return cls === 1 ? 'V-1' : cls === 2 ? 'V-2' : cls === '3b' ? 'V-3b' : 'V-3'; } if (e.pos === 'n') return /u$/.test(e.nk) ? 'N-U' : /a$/.test(e.nk) ? 'N-A' : 'N-I'; if (e.pos === 'adj') return 'ADJ'; return null; }
  const ibtn = info => `<button class="ibtn" type="button" data-info='${esc(JSON.stringify(info))}' aria-label="Explain">i</button>`;
  // ---------------- entry page ----------------
  function verbTableHTML(e, hl) {
    const c = TM.conjugate(e.hw, { cls: e.v && e.v.cls, irr: e.v });
    const clit = S.settings.clitics; const pid = packFor(e);
    const cell = f => { const on = hl && norm(f.replace(/^(mu|mi|ti|si|ndi|vi) /, '').replace(/^(mi|ti|si|ndi|vi) /, '')) === hl; return `<td class="la ${on ? 'hl' : ''}">${esc(f)}</td>`; };
    const persons = TM.PERS;
    let html = `<div class="section-title">${T('Conjugation')} <span class="muted">· ${c.irregular ? T('irregular') : T('class') + ' ' + c.cls}${c.refl ? ', ' + T('reflexive') : ''} · ${T('auxiliary')} <i>${c.aux}</i></span></div><p class="small muted">${T('Tap <b>i</b> beside a tense to see what it does, with a sentence for every form.')}</p>`;
    const tenses = [['pres', 'Present'], ['perf', 'Past'], ['impf', 'Imperfect'], ['cond', 'Conditional'], ['subj', 'Present subjunctive (mu + …)'], ['isubj', 'Imperfect subjunctive']];
    html += `<div class="subtabs">${tenses.map(([t, n], i) => `<button data-show="vt-${t}" class="${i === 0 ? 'on' : ''}">${T(n)}</button>`).join('')}</div>`;
    for (const [t, n] of tenses) {
      const forms = t === 'perf' ? c.tenses.perf : (clit ? TM.withClitics(c.tenses[t]) : c.tenses[t]);
      const fem = t === 'perf' ? null : (clit ? TM.withClitics(c.tenses[t], true) : null);
      html += `<div class="vt" id="vt-${t}" ${t === 'pres' ? '' : 'hidden'}><table class="para"><thead><tr><th>${esc(T(n))} ${ibtn({ kind: 'tense', t, pid, hw: e.hw })}</th><th>${t === 'isubj' ? '<span class="muted">si</span>' : ''}</th></tr></thead><tbody>${forms.map((f, i) => `<tr><th>${esc(persons[i])}</th>${cell(f)}${fem && (i === 2 || i === 5) && fem[i] !== f ? `<td class="la muted">${esc(fem[i])}</td>` : ''}</tr>`).join('')}</tbody></table></div>`;
    }
    html += `<table class="para"><tbody>${c.imp ? `<tr><th>${T('Imperative')} ${ibtn({ kind: 'tense', t: 'imp', pid, hw: e.hw })}</th>${cell(c.imp[0] + '! · ' + c.imp[1] + '!')}</tr>` : ''}<tr><th>${T('Gerund')} ${ibtn({ kind: 'tense', t: 'ger', pid, hw: e.hw })}</th>${cell(c.ger)}</tr><tr><th>${T('Past participle')} ${ibtn({ kind: 'tense', t: 'pp', pid, hw: e.hw })}</th>${cell(c.ppForms.join(', '))}</tr></tbody></table>`;
    return html;
  }
  function nounFormsHTML(e, hl) {
    const pid = packFor(e); const art = e.g === 'f' ? ['a', 'i'] : ['u', 'i']; const pl = (e.f && e.f.pl) || TM.plural(e.hw, e.g);
    const sg = e.hw; const a = (w, A) => (/^[aeiouàèéìòóù]/.test(w) ? "l'" : A + ' ') + w;
    const cell = (f, w) => `<td class="la ${hl && norm(w) === hl ? 'hl' : ''}">${esc(f)}</td>`;
    return `<div class="section-title">${T('Forms')}</div><table class="para"><tbody><tr><th>${T('Singular')} ${ibtn({ kind: 'form', k: 'sg', pid, hw: e.hw })}</th>${cell(a(sg, art[0]), sg)}</tr><tr><th>${T('Plural')} ${ibtn({ kind: 'form', k: 'pl', pid, hw: e.hw })}</th>${cell((/^[aeiouàèéìòóù]/.test(pl) ? "l'" : art[1] + ' ') + pl, pl)}</tr></tbody></table>`;
  }
  function adjFormsHTML(e, hl) {
    const pid = 'ADJ'; const f = e.f || {}; const auto = TM.adjForms(e.hw); const forms = [e.hw, f.f || auto[1], f.mp || auto[2], f.fp || auto[3]];
    const cell = w => `<td class="la ${hl && norm(w) === hl ? 'hl' : ''}">${esc(w)}</td>`;
    return `<div class="section-title">${T('Forms')}</div><table class="para"><tbody>${[['Masculine', 'm'], ['Feminine', 'f'], ['Masculine plural', 'mp'], ['Feminine plural', 'fp']].map(([n, k], i) => `<tr><th>${T(n)} ${ibtn({ kind: 'form', k, pid, hw: e.hw })}</th>${cell(forms[i])}</tr>`).join('')}</tbody></table>`;
  }
  const srcText = t => esc(t).replace(/\n\n/g, '</p><p>');
  async function renderWord(nk, hlForm) {
    await Data.ready;
    view.innerHTML = `<div class="skel" style="width:40%"></div><div class="skel"></div><div class="skel" style="width:70%"></div>`;
    const e = await lookup(nk);
    if (!e) { const alts = await looseMatches(nk); view.innerHTML = `<div class="empty">${T('No entry for')} <b>${esc(nk)}</b>.${alts.length ? ` ${T('Did you mean')} ${alts.map(a => `<a href="#/w/${encodeURIComponent(a.nk)}">${esc(a.hw)}</a>`).join(', ')}?` : ''}<br><a class="btn" href="#/s/${encodeURIComponent(nk)}">${T('Search')}</a></div>`; return; }
    pushHistory(e.nk, e.hw, gloss(e));
    const fav = S.favs.some(f => f.nk === e.nk);
    const chips = Object.keys(e.src).filter(k => SRC_LABEL[k]).map(k => `<span class="chip">${T(SRC_LABEL[k])}</span>`).join('');
    let html = `<div class="entry-top"><h1 class="la">${esc(e.hw)}</h1><div class="entry-actions">${navigator.share ? `<button class="iconbtn sharebtn" data-hw="${esc(e.hw)}" aria-label="Share">${ICONS.share}</button>` : ''}<button class="iconbtn fav" data-nk="${esc(e.nk)}" data-hw="${esc(e.hw)}" aria-label="Save">${fav ? '★' : '☆'}</button></div></div>`;
    html += `<div class="jumps">${[['meaning', 'Meaning'], e.pos === 'v' || e.pos === 'n' || e.pos === 'adj' ? ['forms', 'Forms'] : null, e.src.ml || e.src.sc || e.src.mz ? ['sources', 'Dictionaries'] : null].filter(Boolean).map(([id, n]) => `<a class="chip" data-jump="${id}" href="#">${T(n)}</a>`).join('')}</div>`;
    html += `<div class="card entry" id="meaning"><div class="hwline"><span class="hw la">${esc(e.hw)}</span>${e.f && e.f.alt ? ` <span class="muted small">${T('also')} ${esc(e.f.alt.slice(0, 3).join(', '))}</span>` : ''}</div><div class="meta">${esc(POS_LABEL(e))} ${chips}</div>`;
    const itList = [...new Set(e.it.map(x => x.toLowerCase()))];
    if (IT()) { if (itList.length) html += `<div class="gl-en">${itList.map(g => `<div>${esc(g)}</div>`).join('')}</div>`; if (e.en.length) html += `<div class="gl-it"><span class="k">${T('English')}</span> ${esc(e.en.join('; '))}</div>`; }
    else { if (e.en.length) html += `<div class="gl-en">${e.en.map(g => `<div>${esc(g)}</div>`).join('')}</div>`; if (itList.length) html += `<div class="gl-it"><span class="k">${T('Italian')}</span> ${esc(itList.join('; '))}</div>`; }
    if (e.note) html += `<p class="note-line">${esc(e.note)}</p>`;
    if (e.ex && e.ex.length) html += `<div class="exs">${e.ex.map(x => `<div class="la">${esc(x)}</div>`).join('')}</div>`;
    if (e.ety) html += `<p class="small muted ety">${esc(e.ety)}</p>`;
    html += `</div>`;
    if (e.pos === 'v') html += `<div id="forms">${verbTableHTML(e, hlForm)}</div>`;
    else if (e.pos === 'n') html += `<div id="forms">${nounFormsHTML(e, hlForm)}</div>`;
    else if (e.pos === 'adj') html += `<div id="forms">${adjFormsHTML(e, hlForm)}</div>`;
    if (e.src.ml || e.src.sc || e.src.mz) {
      html += `<div id="sources">`;
      if (e.src.ml) html += `<details class="src" open><summary>Malara, <i>Vocabolario dialettale calabro-reggino-italiano</i> (Reggio, 1909)</summary><div class="srcbody ${S.settings.abridge ? 'abridged' : ''}"><p>${srcText(e.src.ml)}</p>${S.settings.abridge && e.src.ml.length > 600 ? `<button class="morebtn" type="button">${T('more…')}</button>` : ''}<p class="small muted">${T('The Reggio word with its Italian meanings, as printed. Text from an OCR scan and may contain errors.')}</p></div></details>`;
      if (e.src.mz) html += `<details class="src" ${e.src.ml ? '' : 'open'}><summary>Marzano, <i>Dizionario etimologico del dialetto calabrese</i> (Laureana di Borrello, 1928)</summary><div class="srcbody"><p>${srcText(e.src.mz)}</p><p class="small muted">${T('The dialect of Laureana, with Marzano\'s etymologies, which are often fanciful. OCR text; errors are the scanner\'s.')}</p></div></details>`;
      if (e.src.sc) html += `<details class="src" ${e.src.ml || e.src.mz ? '' : 'open'}><summary>Scerbo, <i>Sul dialetto calabro</i> (Florence, 1886)</summary><div class="srcbody"><p>${srcText(e.src.sc)}</p><p class="small muted">${T('The dialect of Marcellinara near Catanzaro, with infinitives in -are and -ire. OCR text; errors are the scanner\'s.')}</p></div></details>`;
      html += `</div>`;
    }
    const sims = await looseMatches(e.nk);
    const { arr } = await letter(letterOf(e.nk)); const near = arr.filter(x => x.nk !== e.nk && x.nk.startsWith(e.nk.slice(0, Math.min(4, e.nk.length)))).slice(0, 10);
    const simAll = [...sims, ...near.filter(n => !sims.includes(n))].slice(0, 12);
    if (simAll.length) html += `<div class="section-title">${T('Nearby words')}</div><p class="similar">${simAll.map(s => `<a href="#/w/${encodeURIComponent(s.nk)}"><span class="la">${esc(s.hw)}</span><span class="gl">${esc(gloss(s))}</span></a>`).join('')}</p>`;
    view.innerHTML = html;
    view.querySelectorAll('.morebtn').forEach(b => b.onclick = () => { b.parentElement.classList.remove('abridged'); b.remove(); });
    if (hlForm) { const el = view.querySelector('.hl'); if (el) { const pane = el.closest('.vt'); if (pane && pane.hidden) { view.querySelectorAll('.vt').forEach(x => x.hidden = x !== pane); view.querySelectorAll('.subtabs button').forEach(x => x.classList.toggle('on', x.dataset.show === pane.id)); } el.scrollIntoView({ block: 'center' }); } }
    else view.scrollTo(0, 0);
  }
  function pushHistory(nk, hw, gl) { S.history = [{ nk, hw, gl }].concat(S.history.filter(h => h.nk !== nk)).slice(0, 100); save('history', S.history); }
  // ---------------- search ----------------
  let lastQuery = '';
  const row = (e, extra) => `<a class="row" href="#/w/${encodeURIComponent(e.nk)}${extra && extra.form ? '?f=' + encodeURIComponent(extra.form) : ''}"><span class="hw la">${esc(e.hw)}</span> <span class="pos">${esc(T(CORE.pos[e.pos] || e.pos))}${e.pos === 'n' && e.g ? ' ' + e.g : ''}</span>${extra && extra.desc ? `<span class="chip">${esc(T(extra.desc))}</span>` : ''}<span class="gl">${esc(gloss(e))}${gloss2(e) && e.en.length && e.it.length ? ` <i class="muted">· ${esc(gloss2(e))}</i>` : ''}</span></a>`;
  async function doSearch(q) {
    const nq = norm(q); lastQuery = q;
    if (!nq) { renderHome(); return; }
    await Data.ready;
    view.innerHTML = `<div class="skel"></div><div class="skel" style="width:60%"></div>`;
    const { arr } = await letter(letterOf(nq));
    const exact = arr.filter(e => e.nk === nq);
    const found = new Map(); const add = (e, x) => { if (!found.has(e.nk)) found.set(e.nk, { e, x }); };
    exact.forEach(e => add(e));
    // multi-word: drop clitics and auxiliaries, analyse the content word (go dito → dir)
    const SKIP = new Set(['te', 'el', 'la', 'i', 'le', 'me', 'se', 've', 'ghe', 'ne', 'no', 'mi', 'ti', 'lu', 'ela', 'lori', 'lore', 'go', 'ga', 'gavemo', 'gave', 'son', 'si', 'ze', 'semo', 'xe', 'gavea', 'gera', 'era', 'ero', 'che']);
    const toks = nq.split(' ').filter(Boolean); const content = toks.length > 1 ? toks.filter(t => !SKIP.has(t)) : [];
    for (const t of content) for (const c of TM.analyze(t)) { const e = await lookup(norm(c.key)); if (e && (!c.pos || e.pos === c.pos)) add(e, { desc: c.desc + (toks[0] !== t ? ' after ' + toks.slice(0, toks.indexOf(t)).join(' ') : ''), form: t }); }
    // inflected forms
    for (const c of TM.analyze(nq)) { if (c.key === nq) continue; const e = await lookup(norm(c.key)); if (e && (!c.pos || e.pos === c.pos || (c.pos === 'n' && e.pos === 'adj') || (c.pos === 'adj' && e.pos === 'n'))) add(e, { desc: c.desc, form: nq }); }
    // spelling variants and prefixes
    if (OLD[nq]) { const e = await lookup(norm(OLD[nq])); if (e) add(e, { desc: 'variant form' }); }
    for (const e of await looseMatches(nq)) add(e, { desc: 'variant spelling' });
    const pre = arr.filter(e => e.nk !== nq && e.nk.startsWith(nq)).slice(0, 40);
    if (lastQuery !== q) return;
    let html = '';
    const main = [...found.values()];
    if (main.length) html += `<div class="section-title">${T('Calabrian')}</div><div class="results">${main.map(({ e, x }) => row(e, x)).join('')}</div>`;
    html += `<div id="engres"><div class="skel" style="width:50%"></div></div>`;
    if (pre.length) html += `<div class="section-title">${T('Begins with')} ${esc(nq)}</div><div class="results">${pre.map(e => row(e)).join('')}</div>`;
    view.innerHTML = html; view.scrollTo(0, 0);
    // English and Italian → Calabrian
    try {
      const [en, it] = await Promise.all([getJSON('data/en.json'), getJSON('data/it.json')]);
      const words = nq.split(' ').filter(w => w.length > 1 && !['the', 'to', 'a', 'an', 'of'].includes(w));
      const tally = (idx) => { const t = new Map(); for (const w of words) for (const [id] of (idx[w] || []).slice(0, 60)) t.set(id, (t.get(id) || 0) + 1); return [...t.entries()].filter(([, n]) => n >= Math.min(2, words.length)).sort((a, b) => b[1] - a[1]).slice(0, 20); };
      const enHits = tally(en), itHits = tally(it);
      if (lastQuery !== q) return;
      const box = $('#engres'); if (!box) return;
      let h2 = '';
      const render = async (hits, title) => { const es = []; for (const [id] of hits) { const e = await byId(id); if (e && !found.has(e.nk)) es.push(e); } if (es.length) h2 += `<div class="section-title">${title}</div><div class="results">${es.map(e => row(e)).join('')}</div>`; };
      if (IT()) { await render(itHits, T('Italian → Calabrian')); await render(enHits, T('English → Calabrian')); } else { await render(enHits, T('English → Calabrian')); await render(itHits, T('Italian → Calabrian')); }
      if (!main.length && !pre.length && !h2) h2 = `<div class="empty">${T('Nothing found for')} <b>${esc(q)}</b>. ${T('Try another spelling: s for z or x, single for double letters (casa, cassa, caxa).')}</div>`;
      box.innerHTML = h2;
    } catch (e) { const box = $('#engres'); if (box) box.innerHTML = ''; }
  }
  // ---------------- home / saved / settings ----------------
  const CV = typeof CORE_VOCAB !== 'undefined' ? CORE_VOCAB : [];
  const WOTD = CV.filter(w => !/\s/.test(w[0]) && w[1] !== 'art' && w[1] !== 'pron' && w[1] !== 'conj' && w[0].length > 2).map(w => norm(w[0]));
  const TIPS = ['Type any form of a verb: mangiau, vaju, dissi, vattindi all lead to the dictionary word, with the form named.', 'Spelling varies from village to village: if a word is not found, try dd for ll or ddh, j for i or gh, v for b, or u for a final o.', 'Tap the small i beside a tense to see what it does, with a sentence for every person.', 'Type an English or Italian word to go the other way: "dog", "cane" and "cani" all meet at the same entry.', 'Southern Calabrian has no future tense: dumani vaju, "tomorrow I go". And no infinitive after another verb: vogghiu mu mangiu, "I want to eat".', 'The past of every story is the passato remoto: jiu, dissi, vinni, mangiau. The compound past with aviri is rare.', 'Malara 1909 gives the Reggio word with its Italian; Marzano 1928 adds the etymology; Scerbo 1886 the speech of Catanzaro.', 'Save a word with ☆ at the top of its entry; the bookmark at the top of the screen opens your own lexicon.', 'The Reader has only real texts: Conia\'s psalms, the lullabies and songs of the people, and Boccaccio in the dialects of Reggio, Catanzaro, Cosenza and Vibo.', 'Nci is "to him, to her, there" and ndi is "of it, us": nci dissi, ndi vogghiu, ndi jamu. Half of Calabrian syntax lives in these two little words.'];
  const TIPS_IT = ['Scrivi qualunque forma di un verbo: mangiau, vaju, dissi, vattindi portano tutte alla parola del dizionario, con la forma nominata.', 'La grafia cambia da paese a paese: se una parola non si trova, prova dd per ll o ddh, j per i o gh, v per b, o u per una o finale.', 'Tocca la piccola i accanto a un tempo per vedere a cosa serve, con una frase per ogni persona.', 'Scrivi una parola italiana o inglese per andare nell\'altro senso: "cane", "dog" e "cani" si incontrano alla stessa voce.', 'Il calabrese meridionale non ha il futuro: dumani vaju, "domani vado". E non ha l\'infinito dopo un altro verbo: vogghiu mu mangiu, "voglio mangiare".', 'Il passato di ogni racconto è il passato remoto: jiu, dissi, vinni, mangiau. Il passato prossimo con aviri è raro.', 'Malara 1909 dà la parola reggina con il suo italiano; Marzano 1928 aggiunge l\'etimologia; Scerbo 1886 la parlata di Catanzaro.', 'Salva una parola con ☆ in cima alla sua voce; il segnalibro in alto apre il tuo lessico.', 'Il Lettore ha solo testi veri: i salmi di Conia, le ninne nanne e i canti del popolo, e Boccaccio nei dialetti di Reggio, Catanzaro, Cosenza e Vibo.', 'Nci è "gli, le, ci" e ndi è "ne, ci": nci dissi, ndi vogghiu, ndi jamu. Metà della sintassi calabrese vive in queste due paroline.'];
  const ICONS = {
    noun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M4 20h16M8 8h8M8 12h8M8 16h5"/></svg>',
    adj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18L10 4l6 14M6.5 13h7"/><path d="M17 10l3 3-3 3"/></svg>',
    pron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M17 5l4 4M21 5l-4 4"/></svg>',
    verb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h11"/><path d="M10 7l5 5-5 5"/><path d="M17 5v14"/><path d="M21 5v14"/></svg>',
    syntax: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h13"/><circle cx="19" cy="12" r="2"/></svg>',
    ref: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M14 4v5h5M8 13h8M8 17h6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/></svg>',
    dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/></svg>',
    verbum: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="9.5" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="9.5" width="5" height="5" rx="1" fill="currentColor"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><rect x="16" y="9.5" width="5" height="5" rx="1" fill="currentColor"/><rect x="3" y="16" width="5" height="5" rx="1"/><rect x="9.5" y="16" width="5" height="5" rx="1" fill="currentColor"/><rect x="16" y="16" width="5" height="5" rx="1"/></svg>',
    nexus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6h7M6 8.5v7M18 8.5v7M8.5 18h7"/></svg>',
    corona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="4.5" r="1.4" fill="currentColor"/><circle cx="19" cy="8.5" r="1.4" fill="currentColor"/><circle cx="19" cy="15.5" r="1.4" fill="currentColor"/><circle cx="12" cy="19.5" r="1.4" fill="currentColor"/><circle cx="5" cy="15.5" r="1.4" fill="currentColor"/><circle cx="5" cy="8.5" r="1.4" fill="currentColor"/><path d="M12 4.5L19 15.5L5 15.5z"/></svg>',
    anagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h4l4 10h4"/><path d="M3 17h4l4-10h4"/><path d="M18 5l3 2-3 2M18 15l3 2-3 2"/></svg>',
    hang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21h8M7 21V3h9v3"/><circle cx="16" cy="9.5" r="2.5"/><path d="M16 12v5M13 14.5l3-1.5 3 1.5M16 17l-2 3M16 17l2 3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><circle cx="12" cy="7" r="2.2" fill="currentColor"/><circle cx="12" cy="13.5" r="2.2" fill="currentColor"/><path d="M14.5 7h5M4.5 13.5h5"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
  };
  const GROUP_INFO = { 'Introduction': ['ref', 'What Calabrian is, sounds, spelling, history', 'Introduction'], 'Nouns and articles': ['noun', 'Articles, plurals, adjectives', 'Nouns'], 'Pronouns': ['pron', 'eu, tu, iddu; mi, ti, nci, ndi', 'Pronouns'], 'Verbs': ['verb', 'Two conjugations, the past, mu, the irregulars', 'Verbs'], 'Syntax': ['syntax', 'Negation, questions, prepositions', 'Syntax'], 'Everyday': ['book', 'Numbers, phrases, the two Calabrias', 'Everyday'] };
  async function renderHome() {
    const day = Math.floor(Date.now() / 86400000); const w = WOTD[day % WOTD.length]; const tip = TIPS[day % TIPS.length];
    const hist = S.history.slice(0, 12), favs = S.favs.slice(0, 12);
    const banners = (typeof HOME_ART !== 'undefined' ? HOME_ART : Object.keys(ART)).filter(k => ART[k]); const bk = banners.length ? banners[Math.floor(Math.random() * banners.length)] : null;
    let html = (bk ? artHTML(bk, 'banner') : '') + `<div class="card hero-card" id="wotd"><div class="wotd-head"><span class="section-title" style="margin:0">${T('Word of the day')}</span><a class="btn small" href="#/w/${WOTD[Math.floor(Math.random() * WOTD.length)]}">${ICONS.dice.replace('<svg', '<svg width="16" height="16" style="vertical-align:-3px;margin-right:4px"')}${T('Random')}</a></div><a class="wotd-hw" href="#/w/${w}">${esc(w)}</a><div class="skel" style="width:60%"></div></div>`;
    const mini = h => `<a class="mini" href="#/w/${encodeURIComponent(h.nk)}"><span class="hw">${esc(h.hw)}</span><span class="gl">${esc(h.gl || '')}</span></a>`;
    if (hist.length) html += `<div class="section-title">${T('Recent')}</div><div class="hscroll">${hist.map(mini).join('')}</div>`;
    if (favs.length) html += `<div class="section-title">${T('My lexicon')} <a class="small" href="#/saved" style="font-weight:400;text-transform:none;letter-spacing:0;margin-left:8px">${T('all')} ${S.favs.length} ›</a></div><div class="hscroll">${favs.map(mini).join('')}</div>`;
    html += `<div class="section-title">${T('Grammar')}</div><div class="tiles">${Object.entries(GROUP_INFO).map(([g, [ic, d, short]]) => `<a class="tile" href="#/gg/${encodeURIComponent(g)}">${ICONS[ic]}<b>${esc(T(short))}</b><span>${esc(T(d))}</span></a>`).join('')}</div>`;
    html += `<a class="tile wide hist" href="#/h">${ICONS.clock}<div><b>${T('History of the language')}</b><span>${T('From Magna Graecia to today: a timeline with the writers, the dictionaries and the texts')}</span></div></a>`;
    const rd = load('read', { done: [], last: null }); const lastP = rd.last && READ.find(x => x.id === rd.last);
    html += `<a class="tile wide" href="#/r${lastP ? '/' + lastP.id : ''}">${ICONS.book}<div><b>${lastP ? T('Continue reading') : T('Reader')}</b><span>${lastP ? esc(ptitle(lastP)) + ' <i>· ' + esc(lastP.author) + '</i>' : T('Proverbs, lullabies, psalms, songs and Boccaccio in four Calabrian dialects, every word tappable')}</span>${rd.done.length ? `<div class="meta2"><em>${rd.done.length} ${T('of')} ${READ.length} ${T('read')}</em></div>` : ''}</div></a>`;
    const st = load('stats', { rounds: 0, best: 0 });
    html += `<a class="tile wide" href="#/play">${ICONS.dice}<div><b>${T('Games')}</b><span>${T('Verbum, Nexus, Corona, matching and more')}</span>${st.rounds ? `<div class="meta2"><em>${st.rounds} ${st.rounds === 1 ? T('round') : T('rounds')} ${T('played')}</em>${st.best ? `<em>${T('best')} ${st.best.toFixed(1)}s</em>` : ''}</div>` : ''}</div></a>`;
    html += `<div class="card tip"><div class="k">${T('Tip')}</div>${esc(IT() ? (TIPS_IT[TIPS.indexOf(tip)] || tip) : tip)}</div>`;
    html += `<footer class="credits">Sources: <b>Giovanni Malara, Vocabolario dialettale calabro-reggino-italiano</b> (Reggio 1909, public domain); <b>G. B. Marzano, Dizionario etimologico del dialetto calabrese</b> (Laureana 1928, public domain); <b>Francesco Scerbo, Sul dialetto calabro</b> (Florence 1886, public domain); <b>Wiktionary</b> Sicilian and Italian entries (CC BY-SA); a core vocabulary, grammar and reader written for this app. ${Data.meta ? `${Data.meta.n.toLocaleString()} entries.` : ''}</footer>`;
    view.innerHTML = html;
    try {
      await Data.ready; const e = await lookup(w); const box = $('#wotd'); if (!box || !e) return;
      box.querySelector('.wotd-hw').textContent = e.hw;
      box.querySelector('.skel').outerHTML = `<div class="muted small">${esc(POS_LABEL(e))}</div><div class="wotd-gl">${esc(gloss(e))}${gloss2(e) ? ` <span class="muted">· ${esc(gloss2(e))}</span>` : ''}</div><a class="btn primary" href="#/w/${w}">${T('Open entry')}</a>`;
    } catch (e) { }
  }
  function renderSaved() {
    let html = `<h1>${T('My lexicon')}</h1><p class="lexintro">${T('A <i>lexicon</i> is a word-hoard. Every word you save here becomes part of your own: look it up, read it in context, play with it until it is yours. The app is built around that single idea, enlarging the store of Calabrian words you truly know.')}</p>`;
    html += S.favs.length ? `${S.favs.length >= 4 ? `<p><a class="btn primary" href="#/play/saved">${T('Play with these words')}</a></p>` : ''}<div class="results">${S.favs.map(h => `<a class="row" href="#/w/${encodeURIComponent(h.nk)}"><span class="hw">${esc(h.hw)}</span><span class="gl">${esc(h.gl || '')}</span></a>`).join('')}</div>` : `<div class="empty">${T('Tap ☆ on a word to save it here.')}</div>`;
    html += `<h2>${T('History')}</h2>`;
    html += S.history.length ? `<div class="results">${S.history.map(h => `<a class="row" href="#/w/${encodeURIComponent(h.nk)}"><span class="hw">${esc(h.hw)}</span><span class="gl">${esc(h.gl || '')}</span></a>`).join('')}</div><p><button class="btn" id="clearhist">${T('Clear history')}</button></p>` : `<div class="empty">${T('No lookups yet.')}</div>`;
    view.innerHTML = html;
    const b = $('#clearhist'); if (b) b.onclick = () => { S.history = []; save('history', []); renderSaved(); };
  }
  function renderSettings() {
    const s = S.settings;
    view.innerHTML = `<h1>${T('Settings')}</h1><div class="settings-h">${T('Language')}</div>
      <div class="setting"><div><b>${T('App language')}</b><div class="d">${T('Explanations, translations and the interface in English or Italian. The dictionary always shows both.')}</div></div><div class="seg" id="langseg"><button data-l="en" class="${s.lang === 'en' ? 'on' : ''}">English</button><button data-l="it" class="${s.lang === 'it' ? 'on' : ''}">Italiano</button></div></div>
      <div class="settings-h">${T('Dictionary')}</div>
      <div class="setting"><div><b>${T('Abridged Malara')}</b><div class="d">${T('Show long dictionary entries trimmed with a "more" link.')}</div></div><button class="btn ${s.abridge ? 'on' : ''}" data-set="abridge">${s.abridge ? T('On') : T('Off')}</button></div>
      <div class="settings-h">${T('Appearance')}</div><h2>${T('Theme')}</h2><div class="swatches">${SKINS.map(([id, name, desc]) => `<button class="swatch ${s.theme === id ? 'on' : ''}" data-skin="${id}" title="${esc(T(desc))}"><div class="pv" style="background:${SKIN_PREVIEW[id][0]};color:${SKIN_PREVIEW[id][1]}">Aa àè</div><div class="nm">${esc(name)}</div></button>`).join('')}</div>
      <h2>${T('Typeface')}</h2><div class="fontpick">${[['mixed', 'Mixed', 'EB Garamond for Calabrian, system sans for the rest'], ['serif', 'Serif', 'EB Garamond everywhere'], ['sans', 'Sans', 'System sans everywhere']].map(([id, name, desc]) => `<button class="${s.font === id ? 'on' : ''}" data-font="${id}"><span class="big" style="font-family:${id === 'sans' ? 'var(--sans-stack)' : 'var(--serif-stack)'}">${esc(T(name))} · figghiu</span><span class="sm">${esc(T(desc))}</span></button>`).join('')}</div>
      <div class="setting"><div><b>${T('Text size')}</b></div><input type="range" id="fs" min="14" max="22" step="1" value="${s.fs}"></div>
      <div class="settings-h">${T('Data & updates')}</div>
      <div class="setting webonly"><div><b>${T('App version')}</b><div class="d">Build ${esc(APP_BUILD)}.</div></div><button class="btn" id="chkupd">${T('Check for updates')}</button></div>
      <div class="setting webonly"><div><b>${T('Reload app')}</b></div><button class="btn" id="hardreload">${T('Reload')}</button></div>
      <h2>${T('About')}</h2><p class="small">Lessico Calabrese brings together four sources. <b>Giovanni Malara, Vocabolario dialettale calabro-reggino-italiano</b> (Reggio, 1909): the Reggio word with its Italian meanings, printed the year after the earthquake. <b>Giovanni Battista Marzano, Dizionario etimologico del dialetto calabrese</b> (Laureana di Borrello, 1928): meanings, etymologies and quotations from the folk songs. <b>Francesco Scerbo, Sul dialetto calabro</b> (Florence, 1886): the grammar and vocabulary of Marcellinara near Catanzaro. <b>Wiktionary</b>'s Sicilian entries (CC BY-SA 4.0) supply English meanings for the words the two dialects share, and its Italian entries give an English rendering of Malara's Italian glosses (marked "English via Italian"). The three old books were read by machine from Internet Archive scans; headwords were checked but the text of each entry may contain scanner errors. The core vocabulary, the grammar, the paradigm sentences, the translations and the notes in the Reader were written for this app; the texts of the Reader are transcribed from the public-domain editions named in each passage.</p><p class="small">The core vocabulary, the conjugation tables, the grammar and the example sentences were written for this app in the Calabrian of the city and its plain. The Reader contains only real texts, transcribed from public-domain editions: Dalmedico's proverbs and songs (1848, 1857), Bernoni's prayers, songs and lullabies (1872, 1873), Musatti (1886), Gritti (1815), Lamberti, Papanti's Boccaccio in Calabrian and Venetian (1875), Goldoni (1760, Wikisource) and the Trattati religiosi of the 1300s (ed. 1891).</p><p class="small muted">Data built ${Data.meta ? esc(Data.meta.built) : ''} · <a href="https://github.com/fogliobooks/lexicon-latinum">Lexicon Latinum, the sister app</a></p>`;
    view.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { s[b.dataset.set] = !s[b.dataset.set]; save('settings', s); renderSettings(); });
    $('#langseg').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; s.lang = b.dataset.l; save('settings', s); applyTheme(); renderSettings(); };
    view.querySelectorAll('.swatch').forEach(b => b.onclick = () => { s.theme = b.dataset.skin; save('settings', s); applyTheme(); view.querySelectorAll('.swatch').forEach(x => x.classList.toggle('on', x === b)); });
    view.querySelectorAll('.fontpick button').forEach(b => b.onclick = () => { s.font = b.dataset.font; save('settings', s); applyTheme(); view.querySelectorAll('.fontpick button').forEach(x => x.classList.toggle('on', x === b)); });
    $('#fs').oninput = ev => { s.fs = +ev.target.value; save('settings', s); applyTheme(); };
    $('#chkupd').onclick = async () => { const b = $('#chkupd'); b.textContent = 'Checking…'; try { const r = await fetch('version.json', { cache: 'no-store' }).then(x => x.json()); if (r.build && r.build !== APP_BUILD) { toast('Update found, reloading…'); if (window.LX_REG) await window.LX_REG.update().catch(() => { }); setTimeout(() => location.reload(), 1200); return; } b.textContent = 'Up to date'; } catch (e) { b.textContent = 'Could not check'; } };
    $('#hardreload').onclick = async () => { try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } catch (e) { } location.reload(); };
  }
  const SKINS = [['calabria', 'Calabria', 'The blue, yellow and white of the Calabrian flag'], ['candida', 'Jancu', 'Plain white'], ['illustrata', 'Russu', 'Red and white'], ['rustic', 'Rùsticu', 'Parchment and sketched icons'], ['navy', 'Notti', 'Deep blue night with neon mint'], ['peach', 'Pèrsica', 'Soft apricot and terracotta'], ['sage', 'Salvia', 'Cool sage greens'], ['ember', 'Brascia', 'Charcoal with glowing amber'], ['purpura', 'Viola', 'Purple with gold']];
  const SKIN_PREVIEW = { navy: ['#0a1730', '#3dffc6'], peach: ['#fff0e4', '#df6b35'], calabria: ['#0b4fa3', '#f5c400'], sage: ['#edf3ea', '#2e6b4e'], ember: ['#1d1a1f', '#ff9d3f'], rustic: ['#ece0c4', '#7a3b1e'], illustrata: ['#b3362e', '#ffffff'], candida: ['#ffffff', '#8b2e2e'], purpura: ['#2a1033', '#e4b84a'] };
  const IS_NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  function applyTheme() {
    const r = document.documentElement; let t = S.settings.theme;
    window.LX_LANG = S.settings.lang; r.lang = S.settings.lang;
    document.querySelectorAll('#tabs a').forEach(a => { if (!a.dataset.label) a.dataset.label = a.textContent.trim(); const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); if (tn) tn.textContent = T(a.dataset.label); });
    const qel = $('#q'); if (qel) { if (!qel.dataset.ph) qel.dataset.ph = qel.placeholder; qel.placeholder = T(qel.dataset.ph); }
    if (IS_NATIVE) r.dataset.native = '1';
    if (!SKINS.some(k => k[0] === t)) { t = 'calabria'; S.settings.theme = t; save('settings', S.settings); }
    r.dataset.skin = t;
    if (S.settings.font === 'mixed') delete r.dataset.font; else r.dataset.font = S.settings.font;
    if (window.LX_EMBEDDED) r.dataset.embedded = '1';
    r.style.setProperty('--fs', S.settings.fs + 'px');
    requestAnimationFrame(() => { const cs = getComputedStyle(r); const bg = (cs.getPropertyValue('--hdr') || cs.getPropertyValue('--bg')).trim() || cs.getPropertyValue('--bg').trim(); document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', bg)); });
    if (window.LXNative) try { window.LXNative.theme(getComputedStyle(r).getPropertyValue('--hdr').trim() || getComputedStyle(r).getPropertyValue('--bg').trim(), getComputedStyle(r).colorScheme === 'dark'); } catch (e) { }
  }
  // ---------------- artwork ----------------
  const ART = (typeof ARTWORK !== 'undefined') ? ARTWORK : {};
  const artHTML = (key, cls) => { const a = ART[key]; if (!a) return ''; return `<figure class="art ${cls || ''}"><img src="art/${a.file}" alt="${esc(a.title)}" loading="lazy"><figcaption class="cap">${esc(a.artist)}, <i>${esc(a.title)}</i>${a.year ? ' (' + esc(a.year) + ')' : ''} · ${T('public domain')}</figcaption></figure>`; };
  // ---------------- reader ----------------
  const READ = typeof READER !== 'undefined' ? READER : [];
  const ptitle = p => (IT() && RD_IT[p.id] && RD_IT[p.id].title) || p.title; const pintro = p => (IT() && RD_IT[p.id] && RD_IT[p.id].intro) || p.intro; const ptrans = (p, k) => (IT() && RD_IT[p.id] ? RD_IT[p.id].en[k] : p.en[k]) || ''; const pnotes = p => (IT() && RD_IT[p.id] && RD_IT[p.id].notes) || p.notes;
  const LEVELS = { 1: ['First steps', 'Proverbs, lullabies and songs of the people'], 2: ['Psalms, songs and Boccaccio', 'Conia\'s psalms, the folk songs, Boccaccio in four dialects'], 3: ['Poetry', 'Sisca\'s Lu ciucciu'] };
  function renderReader() {
    const rd = load('read', { done: [], last: null });
    let html = `<h1>${T('Reader')}</h1>${artHTML('reader')}<p class="small muted">${T('Real Calabrian to read, from the proverbs and lullabies of the people to Conia\'s psalms and Boccaccio in the dialects of Reggio, Catanzaro, Cosenza and Vibo. Every text is public domain, transcribed from the printed edition named; tap any word for its meaning.')}</p><div class="progress"><i style="width:${Math.round(100 * rd.done.length / READ.length)}%"></i></div>`;
    for (const l of [1, 2, 3]) {
      const ps = READ.filter(p => p.level === l); if (!ps.length) continue;
      html += `<div class="lvlhead"><span class="lvl l${l}">${T('Level')} ${l}</span><div><h2>${esc(T(LEVELS[l][0]))}</h2><div class="d">${esc(T(LEVELS[l][1]))}</div></div></div>`;
      html += ps.map(p => `<a class="card pcard ${rd.done.includes(p.id) ? 'read' : ''}" href="#/r/${p.id}">${ART[p.art || p.id] ? `<img src="art/${ART[p.art || p.id].file}" alt="" loading="lazy">` : '<span></span>'}<span><span class="t">${esc(ptitle(p))}</span><span class="a">${esc(p.author)} · ${esc(p.work)} · ${p.la.join(' ').split(/\s+/).length} ${T('words')}</span></span></a>`).join('');
    }
    view.innerHTML = html; view.scrollTo(0, 0);
  }
  const wordify = txt => esc(txt).replace(/([A-Za-zÀ-ÿ]+(?:'[A-Za-zÀ-ÿ]+)?)/g, m => `<span class="w" data-w="${m}">${m}</span>`);
  function renderPassage(id) {
    const p = READ.find(x => x.id === id); if (!p) { view.innerHTML = `<div class="empty">${T('Passage not found.')}</div>`; return; }
    const rd = load('read', { done: [], last: null }); rd.last = id; save('read', rd);
    const i = READ.indexOf(p); const prev = READ[i - 1], next = READ[i + 1]; const done = rd.done.includes(id);
    let html = `<p class="small muted"><a href="#/r">${T('Reader')}</a> · <span class="lvl l${p.level}">${T('Level')} ${p.level}</span></p><h1>${esc(ptitle(p))}</h1><p class="muted">${esc(p.author)}, <i>${esc(p.work)}</i></p>${artHTML(p.art || p.id)}<p class="small">${esc(pintro(p))}</p>`;
    html += `<div class="rtools"><button class="btn" id="trbtn">${T('Show translation')}</button><button class="btn ${done ? 'on' : ''}" id="donebtn">${done ? T('Read ✓') : T('Mark as read')}</button><a class="btn" href="#/play/cloze/${p.id}">${T('Fill the blanks')}</a></div><p class="small muted" style="margin:2px 0 0">${T('Tap a word to look it up.')}</p>`;
    html += `<div class="passage verse" id="passage">${p.la.map((para, k) => `<p>${wordify(para)}</p><div class="tr"><div>${esc(ptrans(p, k))}</div></div>`).join('')}</div>`;
    const nts = pnotes(p); if (nts && nts.length) html += `<h2>${T('Notes')}</h2><dl class="notes">${nts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    html += `<div class="pnav">${prev ? `<a class="btn" href="#/r/${prev.id}">‹ ${esc(ptitle(prev))}</a>` : '<span></span>'}${next ? `<a class="btn primary" href="#/r/${next.id}">${esc(ptitle(next))} ›</a>` : ''}</div>`;
    view.innerHTML = html; view.scrollTo(0, 0);
    $('#trbtn').onclick = () => { const ps = $('#passage'); ps.classList.toggle('showtr'); $('#trbtn').textContent = ps.classList.contains('showtr') ? T('Hide translation') : T('Show translation'); };
    $('#donebtn').onclick = () => { const r = load('read', { done: [], last: null }); if (r.done.includes(id)) r.done = r.done.filter(x => x !== id); else r.done.push(id); save('read', r); const on = r.done.includes(id); $('#donebtn').textContent = on ? T('Read ✓') : T('Mark as read'); $('#donebtn').classList.toggle('on', on); if (on) toast(T('Marked as read')); };
    $('#passage').onclick = ev => { const w = ev.target.closest('.w'); if (!w) return; ev.stopPropagation(); if (w.classList.contains('on') && popEl) { closePop(); return; } $('#passage').querySelectorAll('.w.on').forEach(x => x.classList.remove('on')); w.classList.add('on'); wordPop(w); };
  }
  // northern and older spellings in the texts, mapped to the southern headword
  const OLD = { lu: 'u', la: 'a', li: 'i', le: 'i', ru: 'u', ra: 'a', ri: 'i', chillu: 'chiddu', chilla: 'chiddu', chilli: 'chiddu', illu: 'iddu', illa: 'idda', illi: 'iddi', idju: 'iddu', idja: 'idda', idji: 'iddi', chidju: 'chiddu', chidja: 'chiddu', chidji: 'chiddu', bellu: 'beddu', bella: 'beddu', beju: 'beddu', beija: 'beddu', nun: 'non', no: 'non', ppe: 'pi', pe: 'pi', ppi: 'pi', ccu: 'cu', de: 'di', jeu: 'eu', iu: 'eu', io: 'eu', jiu: 'jiri', jia: 'jiri', ija: 'jiri', ddeu: 'Diu', deu: 'Diu', esta: 'essiri', esti: 'essiri', foze: 'essiri', fu: 'essiri', vozza: 'vuliri', vozzi: 'vuliri', vosi: 'vuliri', tiempu: 'tempu', vientu: 'ventu', cuomu: 'comu', quannu: 'quandu', munnu: 'mundu', pane: 'pani', core: 'cori', nente: 'nenti', duve: 'undi', duvi: 'undi', unni: 'undi', nce: 'nci', nde: 'ndi', ma: 'mu', ntra: 'nta', suonnu: 'sonnu', fuocu: 'focu', piedi: 'pedi', niente: 'nenti', sempre: 'sempri', figghiola: 'figghiolu', gnuri: 'signuri', nudja: 'nuddu', nuju: 'nuddu', nullu: 'nuddu', atru: 'autru', antri: 'autru', autri: 'autru' };
  async function glossData(word) {
    await Data.ready; const nq = norm(word).replace(/^l'|^n'|^d'|^s'|^m'|^t'|^gh'|^c'/, '') || norm(word); const cands = [];
    const exact = await lookup(nq); if (exact) cands.push({ e: exact, desc: 'dictionary form' });
    if (OLD[nq]) { const e = await lookup(norm(OLD[nq])); if (e && !cands.some(c => c.e === e)) cands.push({ e, desc: 'variant form' }); }
    for (const c of TM.analyze(nq)) { if (c.key === nq) continue; const e = await lookup(norm(c.key)); if (e && (!c.pos || e.pos === c.pos || (c.pos === 'n' && e.pos === 'adj') || (c.pos === 'adj' && e.pos === 'n')) && !cands.some(x => x.e === e)) cands.push({ e, desc: c.desc }); }
    if (!cands.length) for (const e of await looseMatches(nq)) cands.push({ e, desc: 'variant spelling' });
    return { nq, list: cands };
  }
  let popEl = null, popScroll = 0;
  function closePop() { if (popEl) { popEl.remove(); popEl = null; } view.querySelectorAll('.passage .w.on').forEach(x => x.classList.remove('on')); }
  async function wordPop(wEl) {
    const word = wEl.dataset.w;
    if (!popEl) { popEl = document.createElement('div'); popEl.id = 'pop'; document.body.appendChild(popEl); popEl.addEventListener('click', ev => ev.stopPropagation()); }
    popEl.innerHTML = `<div class="ph"><span class="phw">${esc(word)}</span></div><div class="skel" style="width:70%;margin:6px 0 2px"></div>`;
    placePop(wEl);
    const token = (popEl._t = (popEl._t || 0) + 1);
    try {
      const { nq, list } = await glossData(word);
      if (!popEl || popEl._t !== token) return;
      let html;
      if (list.length) {
        const g = list[0]; const e = g.e;
        html = `<div class="ph"><span class="phw">${esc(e.hw)}</span><a class="pgo" href="#/w/${encodeURIComponent(e.nk)}?f=${encodeURIComponent(nq)}">${T('Entry ›')}</a></div><div class="pgl">${esc(gloss(e))}${gloss2(e) && e.en.length && e.it.length ? ` <span class="muted">· ${esc(gloss2(e))}</span>` : ''}</div><div class="pgr"><b>${esc(T(g.desc))}</b> · ${esc(POS_LABEL(e))}${list.length > 1 ? `<span class="palt">${T('or')} <a href="#/w/${encodeURIComponent(list[1].e.nk)}?f=${encodeURIComponent(nq)}">${esc(list[1].e.hw)}</a>, ${esc(T(list[1].desc))}</span>` : ''}</div>`;
      } else html = `<div class="ph"><span class="phw">${esc(word)}</span><a class="pgo" href="#/s/${encodeURIComponent(nq)}">${T('Search ›')}</a></div><div class="pgl muted">${T('Not found as a form; perhaps a name or an old spelling.')}</div>`;
      popEl.innerHTML = html; placePop(wEl);
      requestAnimationFrame(() => { const g = popEl && popEl.querySelector('.pgr'); if (g) g.classList.add('in'); });
    } catch (e) { if (popEl) popEl.innerHTML = `<div class="pgl muted">${T('Could not look that up.')}</div>`; }
  }
  function placePop(wEl) {
    let r = wEl.getBoundingClientRect(); const pw = popEl.offsetWidth || 300; const ph = popEl.offsetHeight || 80;
    const barTop = window.innerHeight - (tabsOn ? 96 : 22) - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sab')) || 0);
    if (r.bottom > barTop - 8) { popScroll = Date.now(); view.scrollBy({ top: r.bottom - (barTop - 8), left: 0, behavior: 'instant' }); r = wEl.getBoundingClientRect(); }
    const vw = document.documentElement.clientWidth; const headerH = ($('#top') ? $('#top').getBoundingClientRect().bottom : 0);
    let left = r.left + r.width / 2 - pw / 2; left = Math.max(12, Math.min(vw - pw - 12, left));
    const above = r.top - headerH > ph + 14;
    const top = above ? r.top - ph - 10 : r.bottom + 10;
    popEl.style.left = left + 'px'; popEl.style.top = top + 'px'; popEl.className = above ? 'above' : 'below';
    popEl.style.setProperty('--ax', (r.left + r.width / 2 - left) + 'px');
  }
  document.addEventListener('click', ev => { if (popEl && !ev.target.closest('.passage .w')) closePop(); });
  window.addEventListener('hashchange', closePop);
  view.addEventListener('scroll', () => { if (popEl && Date.now() - popScroll > 400) closePop(); }, { passive: true });
/*GAMES*/
  // ---------------- history timeline ----------------
  const HIST = typeof HISTORY !== 'undefined' ? HISTORY : [];
  const L = o => (o && (o[IT() ? 'it' : 'en'] || o.en)) || '';
  function renderHistory() {
    const eras = HIST.slice().sort((a, b) => a.year - b.year);
    let html = `<h1>${T('History of the language')}</h1><p class="small muted">${T('Scroll down through the centuries. Tap an era for the full story, with links to the texts and chapters.')}</p>`;
    html += `<div class="erajump">${eras.map(e => `<a href="#era-${e.id}" data-era="${e.id}">${esc(L(e.when))}</a>`).join('')}</div>`;
    html += `<div class="timeline">${eras.map((e, i) => `<section class="tl-item" id="era-${e.id}" data-era="${e.id}"><div class="tl-dot"></div><div class="tl-when">${esc(L(e.when))}</div><div class="card tl-card">${ART[e.art] ? `<img class="tl-img" src="art/${ART[e.art].file}" alt="" loading="lazy">` : ''}<h2>${esc(L(e.title))}</h2><p>${esc(L(e.short))}</p><div class="tl-foot"><span class="muted small">${ART[e.art] ? esc(ART[e.art].artist + ', ' + ART[e.art].title) : ''}</span><button class="btn small" data-more="${e.id}">${T('More')} ›</button></div></div></section>`).join('')}</div>`;
    view.innerHTML = html; view.scrollTo(0, 0);
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) x.target.classList.add('in'); }), { root: view, threshold: 0.15 });
    view.querySelectorAll('.tl-item').forEach(el => io.observe(el));
    view.querySelector('.timeline').onclick = ev => { const b = ev.target.closest('[data-more]'); const card = ev.target.closest('.tl-card'); if (!b && !card) return; const id = (b || ev.target.closest('.tl-item')).dataset.more || ev.target.closest('.tl-item').dataset.era; showEra(id); };
    view.querySelector('.erajump').onclick = ev => { const a = ev.target.closest('a'); if (!a) return; ev.preventDefault(); const el = document.getElementById('era-' + a.dataset.era); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }
  function showEra(id) {
    const e = HIST.find(x => x.id === id); if (!e) return;
    const links = (e.links || []).map(([k, i]) => { if (k === 'r') { const p = READ.find(x => x.id === i); return p ? `<a class="chip" href="#/r/${i}">${ICONS.book.replace('<svg', '<svg width="14" height="14" style="vertical-align:-2px;margin-right:3px"')}${esc(ptitle(p))}</a>` : ''; } const c = GRAM.find(x => x.id === i); return c ? `<a class="chip" href="#/g/${i}">${esc(ctitle(c))}</a>` : ''; }).filter(Boolean).join(' ');
    $('#sheet .sheet-body').innerHTML = `<p class="small muted">${esc(L(e.when))}</p><h2>${esc(L(e.title))}</h2>${ART[e.art] ? `<figure class="art"><img src="art/${ART[e.art].file}" alt=""><figcaption class="cap">${esc(ART[e.art].artist)}, <i>${esc(ART[e.art].title)}</i>${ART[e.art].year ? ' (' + esc(ART[e.art].year) + ')' : ''}</figcaption></figure>` : ''}<div class="chapter">${L(e.more)}</div>${links ? `<div class="section-title">${T('Read and learn')}</div><p class="jumps">${links}</p>` : ''}`;
    $('#sheet').hidden = false; document.body.style.overflow = 'hidden';
  }
  // ---------------- grammar ----------------
  const GRAM = typeof GRAMMAR !== 'undefined' ? GRAMMAR : [];
  const PACK_GROUP = { 'Nouns and articles': id => id.startsWith('N-') || id === 'ADJ', 'Verbs': id => id.startsWith('V-') };
  const cview = c => (IT() && GR_IT[c.id]) ? Object.assign({}, c, GR_IT[c.id], { group: c.group }) : c; const ctitle = c => cview(c).title; const gname = g => (IT() && (GROUP_IT[g] || g)) || g;
  const GROUP_IT = { 'Introduction': 'Introduzione', 'Nouns and articles': 'Nomi e articoli', 'Pronouns': 'Pronomi', 'Verbs': 'Verbi', 'Syntax': 'Sintassi', 'Everyday': 'Ogni giorno' };
  const blurb = c => c.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 110).replace(/\s\S*$/, '') + '…';
  function renderGrammarIndex(only) {
    const groups = {}; for (const c of GRAM) (groups[c.group] = groups[c.group] || []).push(c);
    let html = only ? `<p class="small muted"><a href="#/g">${T('Grammar')}</a></p><h1>${esc(gname(only))}</h1>` : `<h1>${T('Grammar')}</h1><p class="small muted">${T('Chapters to read, and a paradigm page for every class of verb and noun with a sentence for each form.')}</p>`;
    for (const g in groups) {
      if (only && g !== only) continue;
      const info = GROUP_INFO[g] || ['ref', '', g];
      html += `<section class="gsec"><h2>${ICONS[info[0]]}${esc(gname(g))}</h2>`;
      const pred = PACK_GROUP[g]; const ids = pred ? Object.keys(PACKS_ALL).filter(pred) : [];
      if (ids.length) html += `<div class="section-title" style="margin-top:6px">${T('Paradigms')}</div><div class="paras">${ids.map(id => `<a href="#/p/${id}">${esc(packTitle(id, PACKS_ALL[id]).replace(/:.*$/, ''))}<span class="la">${esc(PACKS_ALL[id].model)}</span></a>`).join('')}</div>`;
      html += `<div class="section-title" style="margin-top:8px">${T('Chapters')}</div><div class="results">${groups[g].map(c => `<a class="row" href="#/g/${c.id}"><span class="hw">${esc(ctitle(c))}</span><span class="gl">${esc(blurb(cview(c)))}</span></a>`).join('')}</div></section>`;
    }
    view.innerHTML = html;
  }
  function renderChapter(id) {
    const c0 = GRAM.find(x => x.id === id); if (!c0) { view.innerHTML = `<div class="empty">${T('Chapter not found.')}</div>`; return; } const c = cview(c0);
    const i = GRAM.indexOf(c0); const prev = GRAM[i - 1], next = GRAM[i + 1];
    view.innerHTML = `<p class="small muted"><a href="#/g">${T('Grammar')}</a> · ${esc(gname(c0.group))}</p><h1>${esc(c.title)}</h1><div class="chapter">${c.html}</div><div class="pnav">${prev ? `<a class="btn" href="#/g/${prev.id}">‹ ${esc(ctitle(prev))}</a>` : '<span></span>'}${next ? `<a class="btn primary" href="#/g/${next.id}">${esc(ctitle(next))} ›</a>` : ''}</div>`;
    view.scrollTo(0, 0);
  }
  const PERSON_LABEL = ['mi', 'ti te', 'lu el / ela la', 'noaltri', 'voaltri', 'lori i / lore le'];
  function renderPack(id) {
    const pk = PACKS_ALL[id]; if (!pk) { view.innerHTML = `<div class="empty">${T('Paradigm not found.')}</div>`; return; }
    let html = `<p class="small muted"><a href="#/g">${T('Grammar')}</a> · ${esc(gname(pk.group))}</p><h1>${esc(packTitle(id, pk))}</h1><p class="small">${esc(packIntro(id, pk))}</p><p><a class="btn" href="#/w/${encodeURIComponent(norm(pk.model))}">${T('Open the entry for')} ${esc(pk.model)}</a></p>`;
    const order = pk.group === 'Verbs' ? ['pres', 'perf', 'impf', 'cond', 'subj', 'isubj', 'imp', 'ger', 'pp'] : Object.keys(pk.s);
    for (const t of order) {
      const rows = pk.s[t]; if (!rows) continue; const info = tinfo(t) || finfo(t) || { title: t };
      html += `<h2>${esc(info.title)}${info.short ? ` <span class="muted small">· ${esc(info.short)}</span>` : ''}</h2><table class="para sent"><tbody>${rows.map((r, i) => { const [la, en] = packSent(id, pk, t, i); return `<tr>${rows.length === 6 ? `<th>${esc(PERSON_LABEL[i])}</th>` : ''}<td><span class="la">${esc(la)}</span><br><span class="en muted">${esc(en)}</span></td></tr>`; }).join('')}</tbody></table>`;
    }
    view.innerHTML = html; view.scrollTo(0, 0);
  }
  // ---------------- info sheet ----------------
  function showInfo(p) {
    const pk = p.pid ? PACKS_ALL[p.pid] : null; let html = '';
    if (p.kind === 'tense') {
      const info = tinfo(p.t) || { title: p.t, html: '' };
      html += `<h2>${esc(info.title)}</h2>${info.html}`;
      if (p.hw && pk && pk.model !== p.hw && pk.group === 'Verbs') { try { const c = TM.conjugate(p.hw); const forms = p.t === 'imp' ? (c.imp || []) : p.t === 'ger' ? [c.ger] : p.t === 'pp' ? c.ppForms : (p.t === 'perf' ? c.tenses.perf : TM.withClitics(c.tenses[p.t])); html += `<div class="yourword">${T('Your word')}: <b class="la">${esc(forms.join(', '))}</b></div>`; } catch (e) { } }
      if (pk && pk.s[p.t]) html += `<div class="card"><div class="small muted">${T('Examples with')} <b class="la">${esc(pk.model)}</b> (${esc(packTitle(p.pid, pk).toLowerCase())})</div>${pk.s[p.t].map((r, i) => { const [la, en] = packSent(p.pid, pk, p.t, i); return `<p class="ex">${pk.s[p.t].length === 6 ? `<span class="muted small">${esc(PERSON_LABEL[i])}</span> ` : ''}${esc(la)}</p><p class="en">${esc(en)}</p>`; }).join('')}</div>`;
    } else if (p.kind === 'form') {
      const info = finfo(p.k) || { title: p.k, html: '' };
      html += `<h2>${esc(info.title)}</h2>${info.html}`;
      if (pk && pk.s[p.k]) html += `<div class="card"><div class="small muted">${T('Examples with')} <b class="la">${esc(pk.model)}</b></div>${pk.s[p.k].map((r, i) => { const [la, en] = packSent(p.pid, pk, p.k, i); return `<p class="ex">${esc(la)}</p><p class="en">${esc(en)}</p>`; }).join('')}</div>`;
    }
    if (pk) html += `<p class="small"><a href="#/p/${p.pid}">${T('All forms of')} ${esc(pk.model)} ${T('with example sentences →')}</a></p>`;
    $('#sheet .sheet-body').innerHTML = html; $('#sheet').hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeSheet() { $('#sheet').hidden = true; document.body.style.overflow = ''; }
  // ---------------- routing & events ----------------
  function setTab(name) { document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('active', a.dataset.tab === name)); }
  const tabsEl = $('#tabs'); let tabsOn = true, lastY = 0;
  function setTabs(on) { tabsOn = on; tabsEl.classList.toggle('off', !on); document.body.classList.toggle('tabs-off', !on); document.documentElement.style.setProperty('--barspace', on ? '96px' : '22px'); }
  view.addEventListener('scroll', () => { const y = view.scrollTop; const dy = y - lastY; if (view.classList.contains('fit')) return; if (dy > 8 && tabsOn && y > 24) setTabs(false); else if (dy < -10 && !tabsOn) setTabs(true); lastY = y; }, { passive: true });
  $('#tabhandle').addEventListener('click', () => setTabs(true));
  let swipeY = null; document.addEventListener('touchstart', ev => { const t = ev.touches[0]; swipeY = t.clientY > window.innerHeight - 70 ? t.clientY : null; }, { passive: true });
  document.addEventListener('touchmove', ev => { if (swipeY === null) return; if (swipeY - ev.touches[0].clientY > 24) { setTabs(true); swipeY = null; } }, { passive: true });
  const BAR_SHOW = h => h === '#/' || h === '' || h === '#/h' || h === '#/g' || h === '#/r' || h === '#/play' || h === '#/settings' || h === '#/saved' || /^#\/(gg|s)\//.test(h);
  async function route() {
    const h = location.hash || '#/';
    view.classList.remove('fit'); lastY = 0; setTabs(BAR_SHOW(h));
    const m = h.match(/^#\/(play|gg|w|g|p|s|r)?\/?([^?]*)(\?(.*))?$/);
    const kind = m && m[1], arg = m ? decodeURIComponent(m[2] || '') : '', qs = m && m[4] ? new URLSearchParams(m[4]) : null;
    closeSheet(); if (kind !== 's' && !(h === '#/' || h === '')) { /* keep the query only on search pages */ if (!/^#\/w\//.test(h)) { $('#q').value = ''; $('#clearq').hidden = true; } }
    view.style.animation = 'none'; void view.offsetWidth; view.style.animation = '';
    try {
      if (h === '#/' || h === '') { setTab('home'); $('#q').value = ''; $('#clearq').hidden = true; renderHome(); }
      else if (h === '#/saved') { setTab(''); renderSaved(); }
      else if (h === '#/settings') { setTab(''); renderSettings(); }
      else if (h === '#/play' || kind === 'play') { setTab('play'); renderPlay(arg); }
      else if (h === '#/r' || kind === 'r') { setTab('read'); arg ? renderPassage(arg) : renderReader(); }
      else if (h === '#/g') { setTab('grammar'); renderGrammarIndex(); view.scrollTo(0, 0); }
      else if (h === '#/h') { setTab('home'); renderHistory(); }
      else if (kind === 'w') { setTab('home'); await renderWord(norm(arg), qs && qs.get('f') ? norm(qs.get('f')) : null); }
      else if (kind === 's') { setTab('home'); $('#q').value = arg; $('#clearq').hidden = !arg; await doSearch(arg); }
      else if (kind === 'gg') { setTab('grammar'); renderGrammarIndex(arg); view.scrollTo(0, 0); }
      else if (kind === 'g') { setTab('grammar'); renderChapter(arg); }
      else if (kind === 'p') { setTab('grammar'); renderPack(arg); }
      else { renderHome(); }
    } catch (err) { console.error(err); view.innerHTML = `<div class="empty">Something went wrong loading this page.<br><span class="small">${esc(err.message)}</span></div>`; }
  }
  window.addEventListener('hashchange', () => { const h = location.hash || '#/'; if (!navStack._back && navStack[navStack.length - 1] !== h) navStack.push(h); navStack._back = false; route(); });
  $('#q').addEventListener('input', ev => { const q = ev.target.value; $('#clearq').hidden = !q; clearTimeout(searchTimer); searchTimer = setTimeout(() => { if (!q.trim()) { if (location.hash.startsWith('#/s/')) location.hash = '#/'; else if (location.hash === '#/' || location.hash === '') renderHome(); return; } history.replaceState(null, '', '#/s/' + encodeURIComponent(q)); noteSearchHash('#/s/' + encodeURIComponent(q)); setTab('home'); doSearch(q); }, 160); });
  $('#searchform').addEventListener('submit', ev => { ev.preventDefault(); const q = $('#q').value.trim(); if (!q) return; $('#q').blur(); const first = view.querySelector('.results .row'); if (first && (norm(q) === (first.getAttribute('href') || '').replace(/^#\/w\//, '').split('?')[0] || view.querySelectorAll('.results .row').length === 1)) location.hash = first.getAttribute('href'); else { history.replaceState(null, '', '#/s/' + encodeURIComponent(q)); noteSearchHash('#/s/' + encodeURIComponent(q)); doSearch(q); } });
  $('#clearq').onclick = () => { $('#q').value = ''; $('#clearq').hidden = true; $('#q').focus(); location.hash = '#/'; };
  document.addEventListener('click', ev => {
    const ext = ev.target.closest('a[href^="http"]'); if (ext && IS_NATIVE) { ev.preventDefault(); if (window.LXNative) window.LXNative.open(ext.href); return; }
    const ib = ev.target.closest('.ibtn'); if (ib && ib.dataset.info) { ev.preventDefault(); showInfo(JSON.parse(ib.dataset.info)); return; }
    const tb = ev.target.closest('.subtabs button'); if (tb) { const grp = tb.parentElement; grp.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === tb)); grp.querySelectorAll('button').forEach(b => { const pane = document.getElementById(b.dataset.show); if (pane) pane.hidden = b !== tb; }); return; }
    const jp = ev.target.closest('[data-jump]'); if (jp) { ev.preventDefault(); const el = document.getElementById(jp.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const sh = ev.target.closest('.sharebtn'); if (sh) { navigator.share({ title: sh.dataset.hw + ' — Lessico Calabrese', text: sh.dataset.hw, url: location.href }).catch(() => { }); return; }
    const fv = ev.target.closest('.fav'); if (fv) { const nk = fv.dataset.nk, hw = fv.dataset.hw; if (S.favs.some(f => f.nk === nk)) { S.favs = S.favs.filter(f => f.nk !== nk); fv.textContent = '☆'; toast(T('Removed from my lexicon')); } else { const hh = S.history.find(h => h.nk === nk); S.favs.unshift({ nk, hw, gl: hh ? hh.gl : '' }); fv.textContent = '★'; toast(T('Added to my lexicon')); } save('favs', S.favs); return; }
    if (ev.target.closest('.sheet-bg') || ev.target.closest('.sheet-close')) closeSheet();
  });
  document.addEventListener('gesturestart', e => e.preventDefault(), { passive: false });
  let lastTap = 0; document.addEventListener('touchend', e => { const now = Date.now(); if (now - lastTap < 300 && !e.target.closest('input, textarea')) e.preventDefault(); lastTap = now; }, { passive: false });
  applyTheme();
  if (!window.LX_EMBEDDED && !IS_NATIVE && 'serviceWorker' in navigator) {
    let hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) { toast(T('Updating to the latest version…')); setTimeout(() => location.reload(), 600); } hadController = true; });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => { window.LX_REG = reg; reg.update().catch(() => { }); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }); }); setInterval(() => reg.update().catch(() => { }), 30 * 60 * 1000); }).catch(() => { });
  }
  navStack.push(location.hash || '#/');
  route();
})();
