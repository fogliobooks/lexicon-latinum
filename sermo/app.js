/* Sermo — app shell, views and the session runner. Vanilla JS, hash routing. */
(function () {
  'use strict';
  const APP_BUILD = '2026-12-22.1';
  const $ = s => document.querySelector(s);
  const view = $('#view');
  const esc = MD.esc;
  const S = Store.S.settings;
  // one-time move to the calmer defaults: wait for Continue, answer by tapping
  if (!S.v2) { S.autoAdvance = 0; S.inputMode = 'bank'; S.v2 = true; Store.saveSettings(); }
  const DAY = FSRS.DAY;
  const SPK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
  const SLOW = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  let C = null;        // current course (built)
  let P = null;        // progress for C
  let session = null;  // active session
  const BIRD = '<svg class="bird" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="6 5 52 48">  <path d="M10 46 Q21 41 32 46 Q43 41 54 46 L54 51.5 Q43 46.5 32 51.5 Q21 46.5 10 51.5 Z" fill="#FFFDF7" stroke="#2B2B2B" stroke-width="1.3" stroke-linejoin="round"/>  <path d="M32 46 V51.5" stroke="#2B2B2B" stroke-width="1.1" stroke-linecap="round"/>  <path d="M15 47.8 Q23 44.8 30 47.6 M34 47.6 Q41 44.8 49 47.8" stroke="#2B2B2B" stroke-width=".8" fill="none" opacity=".45" stroke-linecap="round"/>  <path d="M19 31 L28 34.5 L26 39.5 Z" fill="#4FC3F7" stroke="#2B2B2B" stroke-width="1.1" stroke-linejoin="round"/>  <ellipse cx="33" cy="35.5" rx="11.5" ry="8.8" fill="#4FC3F7" stroke="#2B2B2B" stroke-width="1.15"/>  <path d="M25 37.5 Q33 45 43.5 36.5 Q40 43.5 33 43.6 Q27.5 43.6 25 37.5 Z" fill="#FFFDF7"/>  <path d="M27 32.5 Q33 29.5 40 33.2 Q36 38 29.5 36.2 Z" fill="#F48FB1" opacity=".9"/>  <circle cx="42" cy="27" r="6.6" fill="#4FC3F7" stroke="#2B2B2B" stroke-width="1.15"/>  <circle cx="45.2" cy="29.2" r="1.9" fill="#F48FB1" opacity=".7"/>  <circle cx="44" cy="25.8" r="1.35" fill="#2B2B2B"/><circle cx="44.5" cy="25.3" r=".45" fill="#FFFFFF"/>  <path d="M47.8 25.4 L55 23.4 L48.6 29 Z" fill="#212635" stroke="#2B2B2B" stroke-width=".8" stroke-linejoin="round"/>  <path d="M30 44 l-1.5 3.2 M34.5 44.2 l0 3.4" stroke="#2B2B2B" stroke-width="1.2" stroke-linecap="round"/>  <path d="M50.5 17.5 l3.2 -3.4" stroke="#212635" stroke-width="1.9" stroke-linecap="round"/>  <path d="M42.5 11.5 h5.2" stroke="#212635" stroke-width="1.9" stroke-linecap="round"/>  <circle cx="34" cy="8.5" r="1.3" fill="#212635"/><circle cx="38" cy="8.5" r="1.3" fill="#212635"/></svg>';
  const ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.7l-5.6 3.1 1.3-6.2L3 9.3l6.3-.7z"/></svg>',
    cloud: '<svg viewBox="0 0 64 40" fill="currentColor" aria-hidden="true"><ellipse cx="22" cy="26" rx="14" ry="9"/><ellipse cx="36" cy="20" rx="15" ry="12"/><ellipse cx="48" cy="27" rx="12" ry="8"/><rect x="8" y="26" width="52" height="10" rx="5"/></svg>',
    bush: '<svg viewBox="0 0 64 40" fill="currentColor" aria-hidden="true"><ellipse cx="18" cy="30" rx="16" ry="10"/><ellipse cx="38" cy="26" rx="18" ry="13"/><ellipse cx="52" cy="31" rx="12" ry="8"/></svg>',
    hills: '<svg viewBox="0 0 140 50" fill="currentColor" aria-hidden="true"><ellipse cx="40" cy="52" rx="50" ry="24"/><ellipse cx="105" cy="54" rx="45" ry="20" opacity=".7"/></svg>'
  };
  const KNOWN_MILESTONES = [25, 50, 100, 200, 300, 500, 750, 1000, 1500, 2000];

  /* ---------- helpers ---------- */
  function toast(msg, ms) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => t.hidden = true, ms || 1800); }
  const darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() { const t = S.theme || 'auto'; const dark = t === 'dark' || (t === 'auto' && darkMQ && darkMQ.matches); document.documentElement.dataset.theme = t; document.documentElement.classList.toggle('dark', !!dark); document.querySelector('meta[name=theme-color]').content = dark ? '#212635' : '#FAF8F2'; document.documentElement.style.setProperty('--fs', (S.fontSize || 18) + 'px'); document.documentElement.dataset.anim = S.animations === false ? 'off' : 'on'; }
  if (darkMQ) darkMQ.addEventListener('change', applyTheme);
  function setTitle(t, back) { $('#title').textContent = t || 'Sermo'; const b = $('#back'); b.hidden = !back; if (back) b.href = back; document.title = t && t !== 'Sermo' ? t + ' · Sermo' : 'Sermo'; }
  function nav(h) { location.hash = h; }
  function sheet(html) { const s = $('#sheet'); s.querySelector('.sheet-body').innerHTML = html; s.hidden = false; }
  function closeSheet() { $('#sheet').hidden = true; }
  $('#sheet .sheet-bg').addEventListener('click', closeSheet); $('#sheet .sheet-close').addEventListener('click', closeSheet);
  const plural = (n, w, ws) => n + ' ' + (n === 1 ? w : (ws || w + 's'));
  const fmtMin = secs => { const m = Math.round(secs / 60); return m < 60 ? m + ' min' : (m / 60).toFixed(1) + ' h'; };
  function spkBtn(lang, text, cls, extra) { return `<button type="button" class="spk ${cls || ''}" data-say="${esc(text)}" data-lang="${esc(lang)}" ${extra || ''} aria-label="Play">${SPK}</button>`; }
  async function say(lang, text, slow, btn) {
    if (!text) return; const course = SERMO.built[lang];
    document.querySelectorAll('.spk.playing').forEach(b => b.classList.remove('playing'));
    if (btn) btn.classList.add('playing');
    await AudioKit.play(lang, text, { slow, locale: course ? course.meta.locale : lang, onend: () => { if (btn) btn.classList.remove('playing'); } });
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); say(b.dataset.lang, b.dataset.say, b.dataset.slow === '1', b); } });
  const status = k => FSRS.status(P && P.cards[k]);
  const cardOf = k => (P && P.cards[k]) || null;

  /* ---------- progress helpers ---------- */
  function courseStats(C, P) {
    const now = Date.now(); let known = 0, learning = 0, fresh = 0, susp = 0;
    for (const it of C.itemList) { const st = FSRS.status(P.cards[Gen.keyItem(it.id)], now); if (st === 'known') known++; else if (st === 'learning') learning++; else if (st === 'suspended') susp++; else fresh++; }
    const due = Gen.dueKeys(C, P, now).length;
    const dueTomorrow = Object.keys(P.cards).filter(k => { const c = P.cards[k]; return c.state !== 0 && !c.suspended && c.due > now && c.due <= now + DAY; }).length;
    return { known, learning, fresh, susp, due, dueTomorrow, total: C.itemList.length };
  }
  function unitMastery(C, P, u) {
    const now = Date.now(); if (!u.items.length) return 0;
    let s = 0; for (const it of u.items) s += FSRS.strength(P.cards[Gen.keyItem(it.id)], now); return s / u.items.length;
  }
  function unitComplete(C, P, u) {
    const ok = u.items.every(it => { const c = P.cards[Gen.keyItem(it.id)]; return c && (c.reps >= 2 || c.known || c.suspended); }) && u.sentences.every(s => { const c = P.cards[Gen.keySent(s.id)]; return c && c.reps >= 1; });
    return ok;
  }
  function nextUnit(C, P) { return C.units.find(u => !(P.units[u.id] || {}).completed) || C.units[C.units.length - 1]; }
  function daysActive(P, n) { const now = Date.now(); let k = 0; for (let i = 0; i < n; i++) if (P.days[Store.dayKey(now - i * DAY)]) k++; return k; }

  /* ---------- views ---------- */
  async function route() {
    if (session && !location.hash.includes('/lesson') && !location.hash.includes('/review') && !location.hash.includes('/weak') && !location.hash.includes('/practice') && !location.hash.includes('/placement') && !location.hash.includes('/script/learn') && !location.hash.includes('/listen/go')) { session.abandon(); session = null; }
    const h = location.hash.replace(/^#\/?/, ''); const parts = h.split('/').filter(Boolean);
    view.scrollTop = 0; document.documentElement.dataset.dir = 'ltr'; closeSheet(); if (!(parts[0] === 'c' && parts[1])) delete document.documentElement.dataset.lang;
    try {
      if (!parts.length) return home();
      if (parts[0] === 'settings') return settings();
      if (parts[0] === 'about') return about();
      if (parts[0] === 'c' && parts[1]) {
        const code = parts[1]; const entry = SERMO.entry(code); if (!entry) return home();
        view.innerHTML = '<div class="wrap"><p class="muted">Loading ' + esc(entry.name) + '…</p></div>';
        C = await SERMO.load(code); P = Store.progress(code); document.documentElement.dataset.dir = C.meta.dir || 'ltr'; document.documentElement.dataset.lang = code;
        const sub = parts[2];
        if (!sub) return courseHome();
        if (sub === 'u' && parts[3]) return unitPage(parts.slice(3).join('/'));
        if (sub === 'lesson' && parts[3]) return startSession('lesson', parts.slice(3).join('/'));
        if (sub === 'practice' && parts[3]) return startSession('practice', parts.slice(3).join('/'));
        if (sub === 'review') return startSession('review');
        if (sub === 'weak') return startSession('weak');
        if (sub === 'placement') return startSession('placement');
        if (sub === 'stats') return statsPage();
        if (sub === 'words') return wordsPage(parts[3] ? decodeURIComponent(parts[3]) : '');
        if (sub === 'script') return parts[3] === 'learn' ? startSession('script') : scriptPage();
        if (sub === 'grammar') return grammarPage();
        if (sub === 'vocab') return parts[3] === 'review' ? startSession('vocabreview') : parts[3] ? startSession('vocab', decodeURIComponent(parts[3])) : vocabPage();
        if (sub === 'listen') return parts[3] === 'go' ? startSession('listen') : listenPage();
        return courseHome();
      }
      home();
    } catch (e) { console.error(e); view.innerHTML = `<div class="wrap"><h1>Something went wrong</h1><p class="muted">${esc(e.message)}</p><p><a class="btn" href="#/">Home</a></p></div>`; }
  }

  function home() {
    setTitle('Sermo', null);
    const dark = document.documentElement.classList.contains('dark');
    const rows = SERMO.registry.map(r => {
      const p = Store.progress(r.code); const n = Object.keys(p.cards).length;
      const known = Object.entries(p.cards).filter(([k, c]) => k[0] === 'i' && c.state !== 0 && !c.suspended && FSRS.status(c) === 'known').length;
      const due = Object.values(p.cards).filter(c => c.state !== 0 && !c.suspended && c.due <= Date.now()).length;
      const state = n ? `<b>${plural(known, 'word')} known</b>${due ? plural(due, 'review') + ' due' : 'nothing due'}` : 'not started';
      return `<li style="--acc:${r.accent};--acc-deep:${dark ? r.accent : r.accentDeep};--acc-soft:${dark ? '#343B50' : r.accentSoft}"><a href="#/c/${r.code}"><span class="mono">${esc(r.emblem)}</span><span class="grow"><div class="native l2">${esc(r.nativeName)}</div><div class="name">${esc(r.name)}</div></span><span class="state">${state}</span></a></li>`;
    }).join('');
    const active = SERMO.registry.map(r => [r, Store.progress(r.code)]).filter(x => x[1].meta.lastAt).sort((a, b) => b[1].meta.lastAt - a[1].meta.lastAt)[0];
    view.innerHTML = `<div class="wrap fade"><div class="mast">${BIRD}<div class="title">Sermo</div><div class="sub">Five languages, one quiet method.</div></div>
      ${active ? `<p style="text-align:center;margin:14px 0 4px"><a class="btn primary" href="#/c/${active[0].code}">Continue ${esc(active[0].name)}</a></p>` : ''}
      <ul class="contents">${rows}</ul>
      <p class="small muted" style="text-align:center;margin-top:18px"><a href="#/about">About, sources and credits</a> · <a href="#/settings">Settings</a></p></div>`;
  }

  function courseHome() {
    setTitle(C.meta.name, '#/');
    const r = SERMO.entry(C.code);
    const st = courseStats(C, P); const started = Object.keys(P.cards).length > 0; const nu = nextUnit(C, P); const pnu = P.units[nu.id] || {};
    const weakN = Gen.weakKeys(C, P, 50).filter(k => FSRS.weakness(P.cards[k]) > 1.6).length;
    let idx = 0;
    const levels = C.levels.map(l => {
      const units = C.unitsByLevel[l.id] || []; if (!units.length) return '';
      const stops = units.map(u => {
        const pu = P.units[u.id] || {}; const cur = u.id === nu.id && started; const i = idx++;
        const x = 0.5 + 0.42 * Math.sin(i * 1.05); const left = x < 0.5;
        const cls = pu.completed ? 'done' : cur ? 'cur' : 'todo';
        const face = pu.completed ? ICON.check : cur ? ICON.star : String(u.index + 1);
        const deco = i % 5 === 2 ? `<span class="deco" style="top:14px;${left ? 'right:8%' : 'left:6%'}">${ICON.cloud}</span>` : i % 7 === 4 ? `<span class="deco bush" style="top:40px;${left ? 'right:10%' : 'left:8%'}">${ICON.bush}</span>` : '';
        return `<div class="stop ${cls}${left ? ' left' : ''}" style="--x:${x.toFixed(3)}">${deco}<a class="pin" href="#/c/${C.code}/lesson/${u.id}" aria-label="${esc(u.title)}">${face}</a><a class="label" href="#/c/${C.code}/lesson/${u.id}">${esc(u.title)}</a><a class="info" href="#/c/${C.code}/u/${u.id}" aria-label="About this unit">i</a></div>`;
      }).join('');
      return `<div class="landmark"><span>${ICON.cloud}${esc(l.id)} <small>· ${esc(l.title)}</small></span></div>${stops}`;
    }).join('');
    const map = `<div class="map" id="map"><svg class="path" aria-hidden="true"></svg>${levels}<div class="end">${ICON.hills}That is the whole path, for now.</div></div>`;
    const head = `<div class="chead"><span class="mono big">${esc(r.emblem)}</span><div class="grow"><div class="cname">${esc(C.meta.name)}</div><div class="cnative l2">${esc(r.nativeName)}</div></div></div>`;
    const first = C.units[0];
    const main = started
      ? `<a class="btn primary wide big" href="#/c/${C.code}/lesson/${nu.id}"><span class="k">${pnu.started ? 'Continue' : 'Next lesson'}</span><span class="t">${esc(nu.title)}</span></a>${st.due ? `<a class="btn wide" href="#/c/${C.code}/review">Review · ${plural(st.due, 'card')} due</a>` : ''}`
      : `<a class="btn primary wide big" href="#/c/${C.code}/lesson/${first.id}"><span class="k">Start</span><span class="t">${esc(first.title)}</span></a><p class="small muted" style="text-align:center;margin-top:12px">Already know some ${esc(C.meta.name)}? <a href="#/c/${C.code}/placement">Take the placement test</a>${C.scriptPack ? `<br>New to the letters? <a href="#/c/${C.code}/script">Learn the ${esc(C.scriptPack.name)}</a>` : ''}</p>`;
    const links = [
      weakN ? `<a href="#/c/${C.code}/weak">Weak words <b>${weakN}</b></a>` : '',
      `<a href="#/c/${C.code}/words">Words</a>`,
      `<a href="#/c/${C.code}/grammar">Grammar</a>`,
      C.vocab.length ? `<a href="#/c/${C.code}/vocab">Vocabulary${vocabDueN() ? ` <b>${vocabDueN()}</b>` : ''}</a>` : '',
      C.code !== 'la' ? `<a href="#/c/${C.code}/listen">Listen</a>` : '',
      C.scriptPack && started ? `<a href="#/c/${C.code}/script">${esc(C.scriptPack.name)}</a>` : '',
      `<a href="#/c/${C.code}/stats">Progress</a>`].filter(Boolean).join('');
    view.innerHTML = `<div class="wrap fade">${head}${main}<nav class="quick">${links}</nav>${map}</div>`;
    drawPath(); window.onresize = drawPath;
  }
  function drawPath() {
    const map = $('#map'); if (!map) { window.onresize = null; return; }
    const svg = map.querySelector('svg.path'); const W = map.clientWidth, H = map.clientHeight;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const pts = Array.from(map.querySelectorAll('.stop')).map(st => ({ x: (0.14 + parseFloat(st.style.getPropertyValue('--x')) * 0.72) * W, y: st.offsetTop + 37, done: st.classList.contains('done') }));
    const segs = [];
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; const my = (a.y + b.y) / 2; segs.push(`<path class="${a.done ? 'done' : 'todo'}" d="M${a.x.toFixed(1)} ${a.y} C${a.x.toFixed(1)} ${my}, ${b.x.toFixed(1)} ${my}, ${b.x.toFixed(1)} ${b.y}"/>`); }
    svg.innerHTML = segs.join('');
  }

  function renderForms(it) { if (!it.forms) return ''; const rows = Object.entries(it.forms).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)} ${spkBtn(C.code, v, 'small', 'style="width:28px;height:28px"')}</td></tr>`).join(''); return `<div class="tblwrap forms"><table class="gram">${it.formsTitle ? `<caption class="muted small" style="text-align:left">${esc(it.formsTitle)}</caption>` : ''}<tbody>${rows}</tbody></table></div>`; }
  function itemRow(it) { const k = Gen.keyItem(it.id); const st = status(k); return `<li><span class="dot ${st}" title="${st}"></span>${spkBtn(C.code, it.l2)}<a class="rowlink" href="#" data-item="${esc(it.id)}"><span class="grow"><div class="l2" style="font-size:1.2rem">${esc(C.disp(it))} <span class="badge">${esc(posLabel(it))}</span></div><div class="muted">${esc(it.l1)}</div></span></a></li>`; }
  const POS = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', pron: 'pronoun', prep: 'preposition', conj: 'conjunction', num: 'numeral', intj: 'interjection', det: 'determiner', phrase: 'phrase', part: 'particle' };
  const posLabel = it => (POS[it.pos] || it.pos) + (it.gender ? ' ' + ({ m: 'm.', f: 'f.', n: 'n.', mf: 'm./f.', pl: 'pl.' }[it.gender] || it.gender) : '');
  function unitPage(uid) {
    const u = C.unitById[uid]; if (!u) return courseHome();
    setTitle(u.title, '#/c/' + C.code);
    const pu = P.units[u.id] || {}; const m = unitMastery(C, P, u);
    const gram = (u.grammar || []).map((g, i) => `<details class="gnote" ${i === 0 ? 'open' : ''} id="${esc(g.id)}"><summary>${esc(g.title)}</summary>${MD.render(g.body)}</details>`).join('');
    const dial = u.dialogue && u.dialogue.length ? `<h3>Dialogue</h3><div class="dialog">${u.dialogue.map(d => `<div class="dline">${spkBtn(C.code, d.l2)}<div class="grow">${d.who ? `<span class="who">${esc(d.who)}</span> ` : ''}<span class="txt">${esc(C.disp(d))}</span><div class="tr">${esc(d.l1)}</div></div></div>`).join('')}</div>` : '';
    view.innerHTML = `<div class="wrap fade"><div class="unitcap">${esc(u.level)} · Unit ${u.index + 1} of ${C.units.length}${pu.completed ? ' · completed' : ''}</div><h1>${esc(u.title)}</h1><p class="intro">${esc(u.intro || '')}</p>
      <a class="btn primary wide" style="margin-top:8px" href="#/c/${C.code}/lesson/${u.id}">${pu.completed ? 'Do the lesson again' : pu.started ? 'Continue lesson' : 'Start lesson'}</a>
      <p class="small muted" style="text-align:center;margin:12px 0 0"><a href="#/c/${C.code}/practice/${u.id}">Practise this unit</a> · <a href="#" id="markknown">I already know this</a></p>
      ${gram ? `<h3>Grammar</h3><div>${gram}</div>` : ''}
      <h3>Vocabulary · ${u.items.length}</h3><ul class="list">${u.items.map(itemRow).join('')}</ul>
      <details class="gnote"><summary>Sentences · ${u.sentences.length}</summary><ul class="list">${u.sentences.map(s => `<li>${spkBtn(C.code, s.l2)}<span class="grow"><div class="l2" style="font-size:1.15rem">${esc(C.disp(s))}</div><div class="muted small">${esc(s.l1)}</div></span></li>`).join('')}</ul></details>
      ${dial}</div>`;
    $('#markknown').onclick = e => { e.preventDefault(); confirmSheet(`Mark “${esc(u.title)}” as known?`, 'Every word and sentence of this unit is scheduled as already known. They will still come up for review in a few weeks to check, and you can always practise the unit on purpose.', 'Mark as known', () => { markUnitKnown(u); route(); }); };
    view.querySelectorAll('[data-item]').forEach(a => a.onclick = e => { e.preventDefault(); itemSheet(a.dataset.item); });
  }
  function markUnitKnown(u) { const now = Date.now(); for (const it of u.items) { const k = Gen.keyItem(it.id); if (!P.cards[k] || P.cards[k].state === 0) P.cards[k] = FSRS.knownCard(now, 21); } for (const s of u.sentences) { const k = Gen.keySent(s.id); if (!P.cards[k] || P.cards[k].state === 0) P.cards[k] = FSRS.knownCard(now, 28); } P.units[u.id] = Object.assign({}, P.units[u.id], { started: now, completed: now, known: true }); Store.saveProgress(C.code, true); toast('Marked as known'); }
  function confirmSheet(title, body, label, fn, danger) { sheet(`<h2>${title}</h2><p>${body}</p><div class="btnrow"><button class="btn ${danger ? '' : 'primary'}" id="cf-ok" ${danger ? 'style="border-color:var(--bad);color:var(--bad)"' : ''}>${esc(label)}</button><button class="btn ghost" id="cf-no">Cancel</button></div>`); $('#cf-ok').onclick = () => { closeSheet(); fn(); }; $('#cf-no').onclick = closeSheet; }
  function itemSheet(id) {
    const it = C.items[id] || C.vocabWords[id]; if (!it) return; const k = it.set ? Gen.keyVocab(id) : Gen.keyItem(id); const c = cardOf(k); const st = status(k);
    const sents = (C.sentencesByItem[id] || []).map(sid => C.sentences[sid]).slice(0, 8);
    const sched = c && c.state ? `Stability ${c.s < 1 ? '< 1 day' : Math.round(c.s) + ' days'} · difficulty ${c.d.toFixed(1)} · ${plural(c.reps, 'review')} · ${plural(c.lapses, 'lapse')} · next ${c.due <= Date.now() ? 'now' : 'in ' + Math.max(1, Math.round((c.due - Date.now()) / DAY)) + ' d'}` : 'Not yet studied';
    sheet(`<div class="row"><span class="grow"><div class="l2" style="font-size:1.9rem">${esc(C.disp(it))}</div><div class="muted">${esc(posLabel(it))}${it.ipa ? ' · /' + esc(it.ipa) + '/' : ''}</div></span>${spkBtn(C.code, it.l2, 'big', '')}</div>
      <p style="font-size:1.2rem">${esc(it.l1)}</p>${it.note ? `<p class="note">${esc(it.note)}</p>` : ''}${renderForms(it)}
      <p class="small muted"><span class="chip ${st === 'known' ? 'ok' : st === 'learning' ? 'warn' : ''}">${st}</span> ${sched}<br>${esc(AudioKit.voiceLabel(C.code, it.l2, C.meta.locale))}</p>
      ${sents.length ? `<h3>In sentences</h3><ul class="list">${sents.map(s => `<li>${spkBtn(C.code, s.l2)}<span class="grow"><div class="l2">${esc(C.disp(s))}</div><div class="muted small">${esc(s.l1)}</div></span></li>`).join('')}</ul>` : ''}
      <div class="btnrow"><button class="btn small" id="it-known">I know this</button><button class="btn small" id="it-susp">${c && c.suspended ? 'Resume' : 'Suspend'}</button><button class="btn small ghost" id="it-reset">Reset</button>${it.set ? `<a class="btn small ghost" href="#/c/${C.code}/vocab" onclick="document.getElementById('sheet').hidden=true">${esc((C.vocabById[it.set] || {}).title || 'Set')}</a>` : `<a class="btn small ghost" href="#/c/${C.code}/u/${C.itemUnit[id]}" onclick="document.getElementById('sheet').hidden=true">Unit</a>`}</div>`);
    $('#it-known').onclick = () => { P.cards[k] = FSRS.knownCard(Date.now(), 21); Store.saveProgress(C.code); toast('Scheduled as known'); itemSheet(id); };
    $('#it-susp').onclick = () => { const cc = P.cards[k] || (P.cards[k] = FSRS.newCard()); cc.suspended = !cc.suspended; if (cc.suspended && cc.state === 0) cc.state = 2; Store.saveProgress(C.code); toast(cc.suspended ? 'Suspended: it will not be asked' : 'Resumed'); itemSheet(id); };
    $('#it-reset').onclick = () => { delete P.cards[k]; Store.saveProgress(C.code); toast('Reset'); itemSheet(id); };
  }
  /* ---------- grammar checks: Babbel-style two-or-three-way choices under an explanation ---------- */
  function renderChecks(g) {
    const cs = (g.checks || []).filter(c => c && Array.isArray(c.options) && c.options.length >= 2);
    if (!cs.length) return '';
    return `<div class="gchecks"><div class="task" style="margin:0 0 -4px">Check yourself</div>${cs.map((c, i) => `<div class="gcheck${i ? ' later' : ''}" data-i="${i}"><div class="gq">${esc(c.q)}</div><div class="gopts">${c.options.map((o, j) => `<button class="choice gopt${o.length > 28 ? ' long' : ''}" data-j="${j}" type="button"><span class="l2">${esc(o)}</span></button>`).join('')}</div><div class="gwhy" hidden></div></div>`).join('')}</div>`;
  }
  function wireChecks(rootEl, onAnswer) {
    const g = rootEl.querySelector('.gchecks'); if (!g) return;
    const checks = Array.from(g.querySelectorAll('.gcheck'));
    checks.forEach((el, i) => {
      el.querySelectorAll('.gopt').forEach(b => b.onclick = () => {
        if (el.classList.contains('answered')) return; el.classList.add('answered');
        const c = (currentChecks || [])[i] || {}; const j = +b.dataset.j; const ok = j === (c.answer || 0);
        el.querySelectorAll('.gopt').forEach(x => { const xj = +x.dataset.j; if (xj === (c.answer || 0)) x.classList.add('right'); else if (xj === j) x.classList.add('wrong'); else x.classList.add('dim'); x.disabled = true; });
        const why = el.querySelector('.gwhy'); why.hidden = false; why.className = 'gwhy ' + (ok ? 'ok' : 'no'); why.textContent = (ok ? 'Right. ' : 'Not quite. ') + (c.why || '');
        const nx = checks[i + 1]; if (nx) { nx.classList.remove('later'); nx.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
        if (onAnswer) onAnswer(ok);
      });
    });
  }
  let currentChecks = null;
  /* ---------- vocabulary builder ---------- */
  function vocabDueN() { return C.vocab.length ? Gen.vocabDueKeys(C, P).length : 0; }
  function vocabSetStats(set) { const now = Date.now(); let known = 0, learning = 0; for (const w of set.words) { const st = FSRS.status(P.cards[Gen.keyVocab(w.id)], now); if (st === 'known') known++; else if (st === 'learning') learning++; } return { known, learning, total: set.words.length, fresh: set.words.length - known - learning }; }
  function vocabPage() {
    setTitle('Vocabulary', '#/c/' + C.code);
    const due = vocabDueN(); let known = 0, total = 0;
    const cards = C.vocab.map(set => {
      const vs = vocabSetStats(set); known += vs.known; total += vs.total;
      const started = vs.known + vs.learning > 0; const done = vs.known === vs.total;
      const label = done ? 'Refresh' : started ? 'Continue' : 'Start';
      return `<div class="vset${done ? ' done' : ''}"><a class="vmain" href="#/c/${C.code}/vocab/${encodeURIComponent(set.id)}"><span class="vtitle">${esc(set.title)}</span><span class="vl2 l2">${esc(set.titleL2 || '')}</span><span class="stack small"><i class="known" style="width:${100 * vs.known / vs.total}%"></i><i class="learning" style="width:${100 * vs.learning / vs.total}%"></i></span><span class="vmeta muted small">${vs.known} of ${vs.total} known${vs.learning ? ` · ${vs.learning} learning` : ''}</span></a><div class="vside"><a class="btn small ${done ? '' : 'primary'}" href="#/c/${C.code}/vocab/${encodeURIComponent(set.id)}">${label}</a><a class="small muted vwords" href="#" data-vset="${esc(set.id)}">words</a></div></div>`;
    }).join('');
    view.innerHTML = `<div class="wrap fade"><h1>Vocabulary builder</h1><p class="muted">Themed word sets with easy exercises: meet a word, pick its meaning, hear it, match it. Everything you learn here is scheduled for review on this device, alongside the course.</p>
      <div class="figures"><div class="fig"><b>${known}</b><span>words known</span></div><div class="fig"><b>${total}</b><span>in ${plural(C.vocab.length, 'set')}</span></div><div class="fig"><b>${due}</b><span>due now</span></div></div>
      ${due ? `<a class="btn primary wide" href="#/c/${C.code}/vocab/review">Review ${plural(due, 'word')} due</a>` : ''}
      <div class="vsets">${cards}</div></div>`;
    view.querySelectorAll('[data-vset]').forEach(a => a.onclick = e => { e.preventDefault(); vocabWordsSheet(a.dataset.vset); });
  }
  function vocabWordsSheet(setId) {
    const set = C.vocabById[setId]; if (!set) return;
    sheet(`<h2 style="margin:0 0 2px">${esc(set.title)}</h2><p class="muted" style="margin:0 0 12px">${esc(set.blurb || '')}</p><ul class="list">${set.words.map(w => { const st = status(Gen.keyVocab(w.id)); return `<li><span class="dot ${st}" title="${st}"></span>${spkBtn(C.code, w.l2)}<a class="rowlink" href="#" data-item="${esc(w.id)}"><span class="grow"><div class="l2" style="font-size:1.2rem">${esc(C.disp(w))} <span class="badge">${esc(posLabel(w))}</span></div><div class="muted">${esc(w.l1)}</div></span></a></li>`; }).join('')}</ul>`);
    $('#sheet').querySelectorAll('[data-item]').forEach(a => a.onclick = e => { e.preventDefault(); itemSheet(a.dataset.item); });
  }
  const listenData = {};
  async function loadListen(code) { if (listenData[code]) return listenData[code]; try { const r = await fetch(SERMO.base + 'listen/' + code + '.json'); if (!r.ok) return null; const d = await r.json(); for (const row of d.sentences) AudioKit.register(code, row.l2, d.audio.replace('{id}', row.id)); listenData[code] = d; return d; } catch (e) { return null; } }
  async function listenPage() {
    setTitle('Listen', '#/c/' + C.code);
    view.innerHTML = '<div class="wrap"><p class="muted">Loading…</p></div>';
    const d = await loadListen(C.code); if (!d) { view.innerHTML = '<div class="wrap"><h1>Listen</h1><p class="muted">No listening set for this language.</p></div>'; return; }
    const L = P.listen || { done: {}, pos: 0 }; const done = Object.keys(L.done).length; const ok = Object.values(L.done).filter(x => x).length;
    view.innerHTML = `<div class="wrap fade"><h1>Listen · ${esc(C.meta.name)}</h1><p>${d.n} sentences recorded by native speakers on <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a>, easiest first. You hear a sentence (as often as you like, slow if you like) and type it; the translation appears afterwards. It is dictation with real voices, the fastest way to train your ear for how the language is actually spoken.</p>
      <div class="grid3"><div class="cell"><b>${done}</b><span class="muted small">done</span></div><div class="cell"><b>${done ? Math.round(100 * ok / done) : 0}%</b><span class="muted small">first-time right</span></div><div class="cell"><b>${Math.max(0, d.n - done)}</b><span class="muted small">to go</span></div></div>
      <div class="btnrow"><a class="btn primary" href="#/c/${C.code}/listen/go">Start listening</a>${L.pos > 0 ? `<button class="btn ghost" id="lrewind">Start easier</button>` : ''}</div>
      <p class="small muted">Audio streams from audio.tatoeba.org, so this mode needs a connection. Each recording is credited to its contributor and carries their Creative Commons licence (mostly CC BY-NC-ND 3.0).</p></div>`;
    const rw = $('#lrewind'); if (rw) rw.onclick = () => { P.listen.pos = Math.max(0, P.listen.pos - 40); Store.saveProgress(C.code); toast('Moved back'); listenPage(); };
  }
  function grammarPage() {
    setTitle('Grammar', '#/c/' + C.code);
    view.innerHTML = `<div class="wrap fade"><h1>Grammar · ${esc(C.meta.name)}</h1><p class="muted">Every note in the course, in teaching order. Notes are also linked from the exercises that use them.</p>${C.units.map(u => `<h3>${esc(u.level)} · ${esc(u.title)}</h3>${(u.grammar || []).map(g => `<details class="gnote" id="${esc(g.id)}"><summary>${esc(g.title)}</summary>${MD.render(g.body)}${renderChecks(g)}</details>`).join('')}`).join('')}</div>`;
    view.querySelectorAll('details.gnote').forEach(d => d.addEventListener('toggle', () => { if (d.open) { currentChecks = (C.grammar[d.id] || {}).checks || []; wireChecks(d); } }));
    if (location.hash.includes('?')) { } 
  }
  function wordsPage(q) {
    setTitle('Words', '#/c/' + C.code);
    const filter = (Store.read('wf.' + C.code, 'all'));
    const now = Date.now();
    const rows = C.itemList.filter(it => { const st = FSRS.status(P.cards[Gen.keyItem(it.id)], now); if (filter !== 'all' && st !== filter) return false; if (!q) return true; const n = Check.stripMarks(q.toLowerCase()); return Check.stripMarks(it.l2.toLowerCase()).includes(n) || it.l1.toLowerCase().includes(n) || (it[C.showField] && Check.stripMarks(it[C.showField].toLowerCase()).includes(n)); });
    view.innerHTML = `<div class="wrap fade"><h1>Words · ${esc(C.meta.name)}</h1><input class="search" id="wq" placeholder="Search ${esc(C.meta.name)} or English" value="${esc(q)}" autocapitalize="off" autocorrect="off"><div class="btnrow seg" id="wf">${['all', 'known', 'learning', 'new', 'suspended'].map(f => `<button class="${filter === f ? 'on' : ''}" data-f="${f}">${f}</button>`).join('')}</div><p class="muted small">${rows.length} words</p><ul class="list card">${rows.slice(0, 400).map(itemRow).join('')}</ul>${rows.length > 400 ? '<p class="muted small">Showing the first 400; narrow the search.</p>' : ''}</div>`;
    let t; $('#wq').oninput = e => { clearTimeout(t); t = setTimeout(() => { history.replaceState(null, '', '#/c/' + C.code + '/words/' + encodeURIComponent(e.target.value)); wordsPage(e.target.value); $('#wq').focus(); const v = $('#wq'); v.setSelectionRange(v.value.length, v.value.length); }, 250); };
    view.querySelectorAll('#wf button').forEach(b => b.onclick = () => { Store.write('wf.' + C.code, b.dataset.f); wordsPage(q); });
    view.querySelectorAll('[data-item]').forEach(a => a.onclick = e => { e.preventDefault(); itemSheet(a.dataset.item); });
  }
  function scriptPage() {
    const sp = C.scriptPack; if (!sp) return courseHome();
    setTitle(sp.name, '#/c/' + C.code);
    view.innerHTML = `<div class="wrap fade"><h1>${esc(sp.name)}</h1><p class="muted">${esc(sp.intro || '')}</p><div class="btnrow"><a class="btn primary" href="#/c/${C.code}/script/learn">Practise the letters</a></div><div class="card"><table class="gram" style="width:100%"><thead><tr><th>Letter</th><th>Sound</th><th>Example</th></tr></thead><tbody>${sp.letters.map(l => `<tr><td style="font-size:1.4rem">${esc(l.ch)}${l.lower && l.lower !== l.ch ? ' ' + esc(l.lower) : ''}</td><td class="muted" style="font-family:var(--sans)">${esc(l.roman || '')}${l.sound ? ' · ' + esc(l.sound) : ''}</td><td>${l.example ? spkBtn(C.code, l.example, '', 'style="width:30px;height:30px"') + ' ' + esc(l.example) + (l.exampleL1 ? ` <span class="muted" style="font-family:var(--sans);font-size:.9rem">${esc(l.exampleL1)}</span>` : '') : ''}</td></tr>`).join('')}</tbody></table></div></div>`;
  }

  /* ---------- stats ---------- */
  function statsPage() {
    setTitle('Progress', '#/c/' + C.code);
    const st = courseStats(C, P); const now = Date.now();
    const weeks = 16; const cells = []; const start = new Date(); start.setHours(0, 0, 0, 0); const dow = (start.getDay() + 6) % 7; const first = start.getTime() - (weeks * 7 - 1 - (6 - dow)) * DAY;
    for (let i = 0; i < weeks * 7; i++) { const t = first + i * DAY; if (t > now + DAY) break; const d = P.days[Store.dayKey(t)]; const n = d ? d.n : 0; cells.push(`<i class="${n === 0 ? '' : n < 15 ? 'l1' : n < 40 ? 'l2' : n < 100 ? 'l3' : 'l4'}" title="${Store.dayKey(t)}: ${n} reviews"></i>`); }
    // reorder into columns (weeks) x rows (days): CSS grid with 16 columns fills row-major, so build row-major by weekday
    const grid = []; for (let r = 0; r < 7; r++) for (let w = 0; w < weeks; w++) { const idx = w * 7 + r; grid.push(cells[idx] || '<i style="opacity:0"></i>'); }
    const last7 = Array.from({ length: 7 }, (_, i) => P.days[Store.dayKey(now - i * DAY)]).filter(Boolean); const n7 = last7.reduce((a, d) => a + d.n, 0), ok7 = last7.reduce((a, d) => a + d.ok, 0);
    const queue = [0, 1, 2, 3, 4, 5, 6].map(i => Object.values(P.cards).filter(c => c.state !== 0 && !c.suspended && (i === 0 ? c.due <= now + DAY : c.due > now + i * DAY && c.due <= now + (i + 1) * DAY)).length);
    const qmax = Math.max(1, ...queue);
    const weak = Gen.weakKeys(C, P, 12).map(k => C.items[k.slice(2)]).filter(Boolean);
    const levels = C.levels.map(l => { const us = C.unitsByLevel[l.id] || []; if (!us.length) return ''; const m = us.reduce((a, u) => a + unitMastery(C, P, u), 0) / us.length; const done = us.filter(u => (P.units[u.id] || {}).completed).length; return `<div class="lvlrow"><span class="id">${esc(l.id)}</span><span class="bar grow"><i style="width:${Math.round(m * 100)}%"></i></span><span class="muted small" style="width:7em;text-align:right">${done}/${us.length} units</span></div>`; }).join('');
    const sentKnown = C.sentList.filter(s => FSRS.status(P.cards[Gen.keySent(s.id)]) === 'known').length;
    const cefr = estimateLevel(C, P);
    view.innerHTML = `<div class="wrap fade"><h1>Progress · ${esc(C.meta.name)}</h1>
      <div class="figures"><div class="fig"><b>${st.known}</b><span>words known</span></div><div class="fig"><b>${st.learning}</b><span>learning</span></div><div class="fig"><b>${st.fresh}</b><span>not yet seen</span></div></div>
      <div class="stack"><i class="known" style="width:${100 * st.known / st.total}%"></i><i class="learning" style="width:${100 * st.learning / st.total}%"></i></div>
      <p class="muted small">“Known” means the scheduler expects you to still recall the word after three weeks or more. ${sentKnown} sentences are at that level too.${cefr ? ` Working level: about <b>${cefr}</b>.` : ''}</p>
      <h3>By level</h3><div>${levels}</div>
      ${C.vocab.length ? (() => { let k = 0, t = 0; for (const v of C.vocab) { const vs = vocabSetStats(v); k += vs.known; t += vs.total; } return `<h3>Vocabulary builder</h3><div class="lvlrow"><span class="id">${k}</span><span class="bar grow"><i style="width:${Math.round(100 * k / Math.max(1, t))}%"></i></span><span class="muted small" style="width:7em;text-align:right">of ${t} words</span></div>`; })() : ''}
      <h3>Activity</h3><div><div class="heat">${grid.join('')}</div><p class="muted small">Last 16 weeks. ${plural(daysActive(P, 30), 'day')} active in the last 30 · ${fmtMin(P.meta.totalSecs)} in total · ${plural(P.meta.totalReviews, 'answer')}${n7 ? ` · ${Math.round(100 * ok7 / n7)}% correct this week` : ''}</p></div>
      <h3>Coming up</h3><div class="queue">${queue.map((n, i) => `<div class="q ${i === 0 ? 'today' : ''}"><span>${n}</span><i style="height:${Math.max(2, 50 * n / qmax)}px"></i><span>${i === 0 ? 'today' : i === 1 ? 'tmrw' : '+' + i + 'd'}</span></div>`).join('')}</div>
      <h3>Hardest words</h3><div>${weak.length ? weak.map(it => `<div class="leech">${spkBtn(C.code, it.l2)}<a class="grow" href="#" data-item="${esc(it.id)}" style="color:inherit"><span class="l2">${esc(C.disp(it))}</span> <span class="muted">${esc(Gen.glossList(it.l1)[0])}</span></a><span class="chip">${plural(cardOf(Gen.keyItem(it.id)).lapses, 'lapse')}</span></div>`).join('') + `<div class="btnrow"><a class="btn small" href="#/c/${C.code}/weak">Practise weak words</a></div>` : '<p class="muted">Nothing stands out yet.</p>'}</div>
      <p class="small muted">Progress is stored on this device. <a href="#/settings">Export a backup</a> from Settings.</p></div>`;
    view.querySelectorAll('[data-item]').forEach(a => a.onclick = e => { e.preventDefault(); itemSheet(a.dataset.item); });
  }
  function estimateLevel(C, P) { let best = null; for (const l of C.levels) { const us = C.unitsByLevel[l.id] || []; if (!us.length) continue; const m = us.reduce((a, u) => a + unitMastery(C, P, u), 0) / us.length; if (m >= 0.6) best = l.id; else break; } return best; }

  /* ---------- settings ---------- */
  function settings() {
    setTitle('Settings', '#/');
    const opt = (k, vals, labels) => `<div class="seg" data-k="${k}">${vals.map((v, i) => `<button data-v="${v}" class="${String(S[k]) === String(v) ? 'on' : ''}">${labels[i]}</button>`).join('')}</div>`;
    const sw = (k, label, desc) => `<div class="setting"><label>${label}<span class="desc">${desc}</span></label>${opt(k, [true, false], ['On', 'Off'])}</div>`;
    const marks = SERMO.registry.filter(r => SERMO.built[r.code] && SERMO.built[r.code].showField).map(r => `<div class="setting"><label>${esc(SERMO.built[r.code].meta.display.showLabel || 'Show marks')} (${esc(r.name)})<span class="desc">Display form with ${r.code === 'la' ? 'macrons' : 'stress marks'}; you never have to type them.</span></label><div class="seg" data-mark="${r.code}"><button data-v="1" class="${S.showMarks[r.code] !== false ? 'on' : ''}">On</button><button data-v="0" class="${S.showMarks[r.code] === false ? 'on' : ''}">Off</button></div></div>`).join('');
    view.innerHTML = `<div class="wrap fade"><h1>Settings</h1>
      <h3>Appearance</h3><div class="card">
        <div class="setting"><label>Theme</label>${opt('theme', ['auto', 'light', 'dark'], ['Auto', 'Light', 'Dark'])}</div>
        <div class="setting"><label>Text size</label><input type="range" min="14" max="22" step="1" value="${S.fontSize}" data-range="fontSize"></div>
        ${sw('animations', 'Animations', 'Turn off for a completely static interface.')}
      </div>
      <h3>Lessons</h3><div class="card">
        <div class="setting"><label>Session length<span class="desc">Exercises per lesson or review. “Endless” keeps going until you stop.</span></label>${opt('lessonLength', [12, 20, 30, 50, 999], ['12', '20', '30', '50', 'Endless'])}</div>
        <div class="setting"><label>After a correct answer<span class="desc">Wait for Continue (recommended), or move on by itself after a pause.</span></label>${opt('autoAdvance', [0, 400, 700, 1200], ['Wait', 'Quick', 'Normal', 'Slow'])}</div>
        <div class="setting"><label>Answer mode<span class="desc">Tapping uses word tiles and choices, with the odd single word to fill in. Typing builds stronger recall but is slower on a phone.</span></label>${opt('inputMode', ['bank', 'type'], ['Tap', 'Type'])}</div>
        <div class="setting"><label>New words<span class="desc">Show each new word on a card first, or meet it directly in a multiple-choice question.</span></label>${opt('introStyle', ['card', 'inline'], ['Card', 'Inline'])}</div>
        <div class="setting"><label>Reviews inside lessons<span class="desc">Share of a lesson given to due cards from other units.</span></label>${opt('reviewMix', [0, 0.3, 0.5], ['None', 'Some', 'Half'])}</div>
        ${sw('speaking', 'Speaking practice', 'Record yourself after some sentences and compare with the recording (needs a microphone).')}
        ${sw('keyboard', 'On-screen letters', 'Show special characters (and a keyboard for other scripts) under the answer box.')}
        ${sw('romanTyping', 'Accept romanised typing', 'For Cyrillic and other scripts: type in Latin letters and it is compared by sound.')}
      </div>
      <h3>Audio</h3><div class="card">
        ${sw('autoplay', 'Play automatically', 'Say each word or sentence when it appears.')}
        <div class="setting"><label>Slow speed</label>${opt('slowRate', [0.6, 0.7, 0.8], ['0.6×', '0.7×', '0.8×'])}</div>
        <div class="setting"><label>Offline audio<span class="desc">Store a course's recordings on this device.</span></label><div class="btnrow" style="margin:0">${SERMO.registry.map(r => `<button class="btn small" data-dl="${r.code}">${esc(r.name)}</button>`).join('')}</div></div>
      </div>
      <h3>Scheduling</h3><div class="card">
        <div class="setting"><label>Target retention<span class="desc">How sure the scheduler should be that you still remember a card when it comes back. Higher means more reviews.</span></label>${opt('retention', [0.85, 0.9, 0.95], ['85%', '90%', '95%'])}</div>
        ${marks}
      </div>
      <h3>Your data</h3><div class="card">
        <div class="setting"><label>Backup<span class="desc">Everything (progress for every language and these settings) as one JSON file. Importing merges; it never lowers a card.</span></label><div class="btnrow" style="margin:0"><button class="btn small" id="exp">Export</button><label class="btn small" style="cursor:pointer">Import<input type="file" accept="application/json,.json" id="imp" hidden></label></div></div>
        <div class="setting"><label>Reset a course<span class="desc">Deletes that language's progress on this device.</span></label><div class="btnrow" style="margin:0">${SERMO.registry.map(r => `<button class="btn small ghost" data-reset="${r.code}" style="color:var(--bad)">${esc(r.name)}</button>`).join('')}</div></div>
      </div>
      <p class="small muted">Sermo build ${APP_BUILD}. <a href="#/about">About and credits</a>.</p></div>`;
    view.querySelectorAll('.seg[data-k]').forEach(seg => seg.querySelectorAll('button').forEach(b => b.onclick = () => { let v = b.dataset.v; if (v === 'true') v = true; else if (v === 'false') v = false; else if (!isNaN(parseFloat(v)) && /^[\d.]+$/.test(v)) v = parseFloat(v); Store.setSetting(seg.dataset.k, v); applyTheme(); settings(); }));
    view.querySelectorAll('.seg[data-mark]').forEach(seg => seg.querySelectorAll('button').forEach(b => b.onclick = () => { S.showMarks[seg.dataset.mark] = b.dataset.v === '1'; Store.saveSettings(); settings(); }));
    view.querySelector('[data-range]').oninput = e => { Store.setSetting('fontSize', +e.target.value); applyTheme(); };
    view.querySelectorAll('[data-dl]').forEach(b => b.onclick = async () => { b.disabled = true; const n = await AudioKit.downloadAll(b.dataset.dl, (d, t) => { b.textContent = `${d}/${t}`; }); b.textContent = n ? 'Stored ✓' : 'No audio yet'; });
    $('#exp').onclick = () => { const blob = new Blob([Store.exportAll()], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'sermo-backup-' + Store.dayKey() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Backup downloaded'); };
    $('#imp').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const n = Store.importAll(await f.text()); toast('Imported ' + plural(n, 'card')); } catch (err) { toast('Import failed: ' + err.message, 3000); } };
    view.querySelectorAll('[data-reset]').forEach(b => b.onclick = () => confirmSheet('Reset ' + esc(SERMO.entry(b.dataset.reset).name) + '?', 'All progress for this language on this device will be deleted. Export a backup first if you might want it back.', 'Delete progress', () => { Store.resetCourse(b.dataset.reset); toast('Progress deleted'); }, true));
  }
  function about() {
    setTitle('About', '#/');
    view.innerHTML = `<div class="wrap fade"><h1>About Sermo</h1>
      <p><i>Sermo</i> is Latin for talk, conversation. The app is built for one learner who wants to become fluent, not entertained: lessons run straight through, every word and sentence is scheduled by <b>FSRS</b> (the spaced-repetition algorithm that outperforms the classic SM-2 on hundreds of millions of real reviews), grammar is taught explicitly with tables, answers are typed, and progress is measured as words you can still recall, not points.</p>
      <h3>Audio</h3><p>Words and sentences come with pre-recorded clips: native-speaker recordings from <a href="https://lingualibre.org" target="_blank" rel="noopener">Lingua Libre</a> (CC BY-SA 4.0) and <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> contributors where available, otherwise studio-quality neural voices generated offline. Each clip's source is shown when you open a word. Where no clip exists, the best voice installed on your device is used.</p>
      <h3>Content</h3><p>The courses were written for this app and follow the CEFR levels A1–C1. Latin uses Classical spelling and restored pronunciation with macrons; Russian shows stress marks. See <code>sermo/courses/SCHEMA.md</code> in the repository to add a language.</p>
      <h3>Privacy</h3><p>Nothing leaves your device. Progress lives in this browser; export it from Settings.</p>
      <p class="small muted">Build ${APP_BUILD}.</p></div>`;
  }

  /* ---------- session runner ---------- */
  function startSession(mode, arg) {
    const back = '#/c/' + C.code;
    let steps = [], title = '', this_set = null;
    const unit = arg ? C.unitById[arg] : null;
    if (mode === 'lesson') { if (!unit) return courseHome(); title = unit.title; steps = Gen.lesson(C, P, S, unit, Gen.dueKeys(C, P).filter(k => { const kind = k[0], id = k.slice(2); return kind === 's' ? C.sentUnit[id] !== unit.id : C.itemUnit[id] !== unit.id; })); if (!(P.units[unit.id] || {}).started && unit.grammar && unit.grammar.length && steps.length) { const L = steps.length, n = unit.grammar.length; unit.grammar.forEach((g, i) => steps.splice(Math.min(steps.length, Math.round((i + 1) * L / (n + 1)) + i), 0, { type: 'note', grammar: g })); } P.units[unit.id] = Object.assign({}, P.units[unit.id], { started: (P.units[unit.id] || {}).started || Date.now() }); }
    else if (mode === 'practice') { if (!unit) return courseHome(); title = 'Practice · ' + unit.title; steps = Gen.practice(C, P, S, unit); }
    else if (mode === 'review') { title = 'Review'; steps = Gen.review(C, P, S); if (!steps.length) { setTitle(title, back); view.innerHTML = `<div class="wrap fade summary"><h1>Nothing is due</h1><p class="muted">The next cards come back ${nextDueText()}.</p><div class="btnrow" style="justify-content:center"><a class="btn primary" href="#/c/${C.code}/lesson/${nextUnit(C, P).id}">Lesson instead</a><a class="btn" href="#/c/${C.code}/weak">Weak words</a><a class="btn ghost" href="${back}">Back</a></div></div>`; return; } }
    else if (mode === 'weak') { title = 'Weak words'; steps = Gen.weak(C, P, S); if (!steps.length) { setTitle(title, back); view.innerHTML = `<div class="wrap fade summary"><h1>No weak words yet</h1><p class="muted">Words you miss more than once will collect here.</p><p><a class="btn" href="${back}">Back</a></p></div>`; return; } }
    else if (mode === 'vocab') { const set = C.vocabById[arg]; if (!set) return nav('#/c/' + C.code + '/vocab'); title = set.title; steps = Gen.vocabSet(C, P, S, set); this_set = set; }
    else if (mode === 'vocabreview') { title = 'Vocabulary review'; steps = Gen.vocabReview(C, P, S); if (!steps.length) { toast('No vocabulary is due'); return nav('#/c/' + C.code + '/vocab'); } }
    else if (mode === 'placement') { title = 'Placement'; return placement(); }
    else if (mode === 'script') { title = C.scriptPack ? C.scriptPack.name : 'Script'; steps = Gen.scriptSteps(C.scriptPack, C.code, Math.min(S.lessonLength, 30)); }
    else if (mode === 'listen') { title = 'Listen'; return loadListen(C.code).then(d => { if (!d) return nav(back); const st = Gen.listenSteps(d, P, Math.min(S.lessonLength, 40)); if (!st.length) { toast('All done!'); return nav(back); } setTitle(title, back); session = new Session('listen', st, null); session.render(); }); }
    if (!steps.length) { toast('Nothing to do here'); return nav(back); }
    setTitle(title, back);
    session = new Session(mode, steps, unit); session.set = this_set; session.render();
  }
  function nextDueText() { const now = Date.now(); const next = Object.values(P.cards).filter(c => c.state !== 0 && !c.suspended && c.due > now).sort((a, b) => a.due - b.due)[0]; if (!next) return 'when you learn more'; const d = (next.due - now) / DAY; return d < 1 ? 'later today' : d < 2 ? 'tomorrow' : 'in ' + Math.round(d) + ' days'; }

  class Session {
    constructor(mode, steps, unit) { this.mode = mode; this.steps = steps; this.unit = unit; this.i = 0; this.done = []; this.t0 = Date.now(); this.exT0 = 0; this.requeued = new Set(); this.newMet = new Set(); this.answered = false; this.hintUsed = false; this.endless = S.lessonLength >= 999; this.correct = 0; this.total = 0; this.lockUntil = 0; this.onKey = this.onKey.bind(this); document.addEventListener('keydown', this.onKey); }
    abandon() { document.removeEventListener('keydown', this.onKey); document.body.classList.remove('insession'); AudioKit.stop(); Store.saveProgress(C.code, true); }
    get ex() { return this.steps[this.i]; }
    render() {
      const ex = this.ex; if (!ex) return this.finish();
      this.answered = false; this.hintUsed = false; this.exT0 = Date.now(); this.sel = null;
      this.lockUntil = Date.now() + 650;   // a fresh screen ignores taps for a moment, so a late tap for Continue cannot answer the next question
      const total = this.endless ? Math.max(this.steps.length, this.i + 1) : this.steps.length;
      const pct = Math.round(100 * this.i / total);
      document.body.classList.add('insession');
      view.innerHTML = `<div class="session"><div class="sbar"><a class="iconbtn" href="#/c/${C.code}" aria-label="Close">×</a><div class="bar"><i style="width:${pct}%"></i></div></div><div class="sbody fade" id="sbody"></div><div class="sfoot" id="sfoot"></div></div>`;
      this.body = $('#sbody'); this.foot = $('#sfoot');
      const r = this['r_' + ex.type]; if (r) r.call(this, ex); else { this.body.innerHTML = '<p>Unknown exercise</p>'; this.footer('Continue', () => this.next()); }
      // preload audio for the next step
      const nx = this.steps[this.i + 1]; if (nx) { const t = nx.tts || nx.answerTts || (nx.item && nx.item.l2) || (nx.sentence && nx.sentence.l2); if (t) AudioKit.preload(nx.lang || C.code, t); }
    }
    footer(label, fn, extra, cls) { this.foot.innerHTML = `${extra || ''}<button class="btn ${cls || 'primary'} grow" id="go">${label}</button>`; $('#go').onclick = fn; this.go = fn; }
    autoplay(text, lang) { if (S.autoplay && text) setTimeout(() => say(lang || C.code, text), 60); }
    audioBlock(text, lang, big) { return `<div class="row">${spkBtn(lang || C.code, text, big ? 'big' : '')}<button type="button" class="spk" data-say="${esc(text)}" data-lang="${esc(lang || C.code)}" data-slow="1" aria-label="Slow">${SLOW}</button></div>`; }
    taskLabel(t) { return `<div class="task">${t}</div>`; }
    charsRow(ex) {
      if (S.keyboard === false || ex.dir === 'l1') return '';
      const sp = C.scriptPack; const chars = (C.meta.chars || []);
      if (sp && sp.keyboard && ex.dir !== 'roman') return `<div class="kbd">${sp.keyboard.map(row => `<div class="krow">${Array.from(row).map(ch => `<button type="button" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('')}</div>`).join('')}</div>`;
      if (!chars.length) return '';
      return `<div class="chars">${chars.map(ch => `<button type="button" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('')}</div>`;
    }
    bindChars(input) { this.body.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => { const ch = b.dataset.ch; const s = input.selectionStart, e = input.selectionEnd; const v = input.value; const up = s > 0 && /[A-ZА-ЯЁ]/.test(v[s - 1] || '') && false; input.value = v.slice(0, s) + ch + v.slice(e); input.focus(); input.setSelectionRange(s + ch.length, s + ch.length); }); }
    inputEl(ex) { const long = ex.long || ex.type === 'listen' && ex.sentence; return `<${long ? 'textarea rows="2"' : 'input type="text"'} class="answer ${ex.dir === 'l1' ? 'en' : ''}" id="ans" autocomplete="off" autocorrect="off" autocapitalize="${ex.dir === 'l1' ? 'sentences' : 'off'}" spellcheck="false" placeholder="${ex.dir === 'l1' ? 'In English' : ex.dir === 'roman' ? 'Latin letters' : 'In ' + esc(C.meta.name)}" lang="${ex.dir === 'l1' ? 'en' : esc(C.meta.locale)}"></${long ? 'textarea' : 'input'}>`; }
    focusInput() { const a = $('#ans'); if (a) { a.focus(); } }

    /* ---- renderers ---- */
    r_meet(ex) {
      const it = ex.item; this.newMet.add(it.id);
      this.body.innerHTML = `${this.taskLabel('New word')}<div class="meet"><div class="row" style="align-items:center;gap:18px"><div class="word l2">${esc(C.disp(it))}</div>${spkBtn(C.code, it.l2, 'big')}</div>${it.gender ? `<div class="muted small">${esc(posLabel(it))}</div>` : ''}<div class="mean">${esc(it.l1)}</div>${it.note ? `<p class="note">${esc(it.note)}</p>` : ''}</div>`;
      this.autoplay(it.l2);
      this.footer('Continue', () => { this.touch(ex.key, 3, true); this.next(); }, '<span class="kbhint">Enter ↵</span>');
    }
    r_note(ex) {
      const g = ex.grammar;
      this.body.innerHTML = `${this.taskLabel('Grammar')}<h2 style="margin:0">${esc(g.title)}</h2><div class="gbody">${MD.render(g.body)}</div>${renderChecks(g)}`;
      currentChecks = g.checks || []; wireChecks(this.body);
      this.footer('Continue', () => this.next(), '<span class="kbhint">Enter ↵</span>');
    }
    r_mc(ex) {
      const lang = ex.lang || C.code;
      const head = ex.listenOnly ? `${this.taskLabel(ex.dir === 'l1' ? 'What do you hear?' : 'Choose what you hear')}${this.audioBlock(ex.tts, lang, true)}` : `${this.taskLabel(ex.script ? 'Which sound?' : ex.dir === 'l1' ? 'What does this mean?' : 'Choose the translation')}<div class="row"><div class="prompt ${ex.dir === 'l2' && !ex.script ? 'en' : ''} grow">${esc(ex.prompt)}</div>${ex.tts && ex.dir === 'l1' ? spkBtn(lang, ex.tts) : ''}</div>`;
      this.body.innerHTML = head + `<div class="choices">${ex.choices.map((c, i) => `<button class="choice ${ex.dir === 'l2' && !ex.script ? 'l2' : ''}" data-i="${i}"><span class="n">${i + 1}</span><span class="grow">${esc(c.text)}</span></button>`).join('')}</div>`;
      if (ex.tts && (ex.dir === 'l1' || ex.listenOnly)) this.autoplay(ex.tts, lang);
      this.body.querySelectorAll('.choice').forEach(b => b.onclick = () => this.pickChoice(ex, +b.dataset.i));
      this.footer('Skip', () => this.pickChoice(ex, -1), '<span class="kbhint">1–4</span>', 'ghost');
    }
    pickChoice(ex, i) {
      if (this.answered) return; this.answered = true;
      const ok = i >= 0 && ex.choices[i].ok;
      this.body.querySelectorAll('.choice').forEach((b, j) => { if (ex.choices[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); else b.classList.add('dim'); });
      const correct = ex.choices.find(c => c.ok);
      if (ex.dir === 'l2' && correct.tts) say(ex.lang || C.code, correct.tts);
      this.resolve(ex, ok ? 'right' : 'wrong', ex.listenOnly ? (ex.reveal || correct.text) : correct.text, ex.dir === 'l2' ? null : (ex.reveal || null));
    }
    r_type(ex) {
      const lang = ex.lang || C.code;
      const label = ex.form ? 'Give the form' : ex.dir === 'l1' ? 'Translate into English' : ex.dir === 'roman' ? 'Transliterate' : `Translate into ${esc(C.meta.name)}`;
      this.body.innerHTML = `${this.taskLabel(label)}<div class="row"><div class="prompt ${ex.dir === 'l1' || ex.script ? '' : 'en'} grow">${esc(ex.prompt)}</div>${ex.tts && ex.dir === 'l1' ? spkBtn(lang, ex.tts) : ''}${ex.script && ex.tts ? spkBtn(lang, ex.tts) : ''}</div>${ex.sub ? `<div class="sub">${esc(ex.sub)}</div>` : ''}${ex.form && ex.l1 ? `<div class="sub muted">${esc(ex.l1)}</div>` : ''}${this.inputEl(ex)}${this.charsRow(ex)}`;
      if (ex.tts && ex.dir === 'l1') this.autoplay(ex.tts, lang);
      const a = $('#ans'); this.bindChars(a); setTimeout(() => a.focus(), 30);
      this.footer('Check', () => this.checkTyped(ex), '<button class="btn ghost" id="dk">Skip</button>');
      $('#dk').onclick = () => { if (!this.answered) { this.answered = true; a.classList.add('wrong'); this.resolve(ex, 'wrong', ex.accepted[0]); } };
    }
    checkTyped(ex) {
      if (this.answered) return; const a = $('#ans'); const v = a.value.trim(); if (!v) { a.focus(); return; }
      this.answered = true;
      let res;
      if (ex.dir === 'l1') res = Check.compareEnglish(v, ex.accepted);
      else if (ex.dir === 'roman') res = Check.compare(v, ex.accepted, { lang: 'en', accents: 'ignore', typoTolerance: false });
      else {
        res = Check.compare(v, ex.accepted, C.compare);
        if (res.verdict === 'wrong' && S.romanTyping && C.scriptPack && C.scriptPack.translit) { const tr = s => Check.stripMarks(s.toLowerCase()).replace(/./g, ch => C.scriptPack.translit[ch] != null ? C.scriptPack.translit[ch] : ch); const r2 = Check.compare(tr(v), ex.accepted.map(tr), { lang: 'en', accents: 'ignore', equivalents: [['y', 'j'], ['kh', 'h'], ['ts', 'c']], typoTolerance: true }); if (r2.verdict !== 'wrong') res = { verdict: 'almost', expected: ex.accepted[0], note: 'Romanised' }; }
      }
      a.classList.add(res.verdict); a.readOnly = true;
      if (ex.dir !== 'l1' && ex.dir !== 'roman' && S.autoplay) { const t = ex.answerTts || ex.tts; if (t) say(ex.lang || C.code, t); }
      this.resolve(ex, res.verdict, res.expected, res.note, v);
    }
    r_listen(ex) {
      const x = ex.sentence || ex.item;
      this.body.innerHTML = `${this.taskLabel('Type what you hear')}${this.audioBlock(ex.tts, C.code, true)}<div id="revealbox" class="sub muted"><button class="btn small ghost" id="reveal">Show the text</button></div>${this.inputEl(ex)}${this.charsRow(ex)}`;
      this.autoplay(ex.tts);
      const a = $('#ans'); this.bindChars(a); setTimeout(() => a.focus(), 30);
      $('#reveal').onclick = () => { this.hintUsed = true; $('#revealbox').innerHTML = `<span class="l2" style="font-size:1.3rem">${esc(ex.reveal)}</span>`; a.focus(); };
      this.footer('Check', () => this.checkTyped(ex), '<button class="btn ghost" id="dk">Skip</button>');
      $('#dk').onclick = () => { if (!this.answered) { this.answered = true; a.classList.add('wrong'); this.resolve(ex, 'wrong', ex.reveal, ex.l1); } };
    }
    r_cloze(ex) {
      this.body.innerHTML = `${this.taskLabel('Fill the gap')}<div class="prompt">${esc(ex.prompt).replace('____', '<span class="gap" id="gapspan">&nbsp;</span>')}</div><div class="sub">${esc(ex.l1)}${ex.hint ? ` <span class="muted">· ${esc(ex.hint)}</span>` : ''}</div>${this.inputEl(ex)}${this.charsRow(ex)}`;
      const a = $('#ans'); this.bindChars(a); setTimeout(() => a.focus(), 30);
      a.oninput = () => { $('#gapspan').textContent = a.value || ' '; };
      this.footer('Check', () => this.checkTyped(ex), '<button class="btn ghost" id="dk">Skip</button>');
      $('#dk').onclick = () => { if (!this.answered) { this.answered = true; a.classList.add('wrong'); $('#gapspan').textContent = ex.gap; this.resolve(ex, 'wrong', ex.full, ex.l1); } };
    }
    r_clozemc(ex) {
      this.body.innerHTML = `${this.taskLabel('Choose the right form')}<div class="prompt">${esc(ex.prompt).replace('____', '<span class="gap">&nbsp;</span>')}</div><div class="sub">${esc(ex.l1)}${ex.hint ? ` <span class="muted">· ${esc(ex.hint)}</span>` : ''}</div><div class="choices">${ex.choices.map((c, i) => `<button class="choice l2" data-i="${i}"><span class="n">${i + 1}</span><span class="grow">${esc(c.text)}</span></button>`).join('')}</div>`;
      this.body.querySelectorAll('.choice').forEach(b => b.onclick = () => { if (this.answered) return; this.answered = true; const ok = ex.choices[+b.dataset.i].ok; this.body.querySelectorAll('.choice').forEach((bb, j) => { if (ex.choices[j].ok) bb.classList.add('right'); else if (bb === b) bb.classList.add('wrong'); else bb.classList.add('dim'); }); if (S.autoplay) say(C.code, ex.answerTts); this.resolve(ex, ok ? 'right' : 'wrong', ex.full); });
      this.footer("Don't know", () => { if (this.answered) return; this.answered = true; this.body.querySelectorAll('.choice').forEach((bb, j) => { if (ex.choices[j].ok) bb.classList.add('right'); else bb.classList.add('dim'); }); this.resolve(ex, 'wrong', ex.full); }, '<span class="kbhint">1–4</span>', 'ghost');
    }
    r_build(ex) {
      this.picked = [];
      this.body.innerHTML = `${this.taskLabel(`Build the sentence in ${esc(C.meta.name)}`)}<div class="prompt en">${esc(ex.prompt)}</div><div class="tiles answerbox" id="abox"></div><div class="tiles" id="bank">${ex.tiles.map((t, i) => `<button class="tile2" data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
      const bank = $('#bank'), abox = $('#abox');
      const redraw = () => { abox.innerHTML = this.picked.map(i => `<button class="tile2" data-p="${i}">${esc(ex.tiles[i])}</button>`).join(''); bank.querySelectorAll('.tile2').forEach(b => b.classList.toggle('used', this.picked.includes(+b.dataset.i))); abox.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { this.picked = this.picked.filter(x => x !== +b.dataset.p); redraw(); }); };
      bank.querySelectorAll('.tile2').forEach(b => b.onclick = () => { if (this.answered) return; const i = +b.dataset.i; if (!this.picked.includes(i)) { this.picked.push(i); redraw(); } });
      this.footer('Check', () => { if (this.answered) return; if (!this.picked.length) return; this.answered = true; const v = this.picked.map(i => ex.tiles[i]).join(' '); const res = Check.compare(v, ex.accepted, Object.assign({}, C.compare, { typoTolerance: false })); if (S.autoplay) say(C.code, ex.answerTts); this.resolve(ex, res.verdict === 'wrong' ? 'wrong' : 'right', res.expected, null, v); }, '<button class="btn ghost" id="dk">Skip</button>');
      $('#dk').onclick = () => { if (!this.answered) { this.answered = true; this.resolve(ex, 'wrong', ex.accepted[0]); } };
    }
    r_match(ex) {
      const left = Gen.shuffle(ex.pairs), right = Gen.shuffle(ex.pairs); this.matchLeft = null; this.matchWrong = new Set(); let remaining = ex.pairs.length;
      this.body.innerHTML = `${this.taskLabel('Match the pairs')}<div class="match"><div class="col">${left.map(p => `<button class="choice l2" data-l="${esc(p.id)}">${esc(p.l2)}</button>`).join('')}</div><div class="col">${right.map(p => `<button class="choice" data-r="${esc(p.id)}">${esc(p.l1)}</button>`).join('')}</div></div>`;
      const sel = (b) => { this.body.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); if (b) b.classList.add('sel'); };
      this.body.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (b.classList.contains('done')) return; this.matchLeft = b; sel(b); const p = ex.pairs.find(x => x.id === b.dataset.l); if (p && S.autoplay) say(C.code, p.tts); });
      this.body.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
        if (!this.matchLeft || b.classList.contains('done')) return; const lid = this.matchLeft.dataset.l;
        if (lid === b.dataset.r) { this.matchLeft.classList.add('done', 'right'); b.classList.add('done', 'right'); this.matchLeft = null; sel(null); remaining--; if (!remaining) { ex.pairs.forEach((p, pi) => this.touch(ex.keys ? ex.keys[pi] : Gen.keyItem(p.id), this.matchWrong.has(p.id) ? 1 : 3, false)); this.total += ex.pairs.length; this.correct += ex.pairs.length - this.matchWrong.size; this.answered = true; this.feedbackBar('right', `${ex.pairs.length - this.matchWrong.size} of ${ex.pairs.length} on the first try`, null, null, ex); } }
        else { this.matchWrong.add(lid); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); }
      });
      this.footer('Skip', () => this.next(), '', 'ghost');
    }
    r_read(ex) {
      this.body.innerHTML = `${this.taskLabel('Read')}<h2 style="margin:0">${esc(ex.title)}</h2><div class="read"><div class="dialog lines">${ex.lines.map((d, i) => `<div class="dline">${spkBtn(C.code, d.l2)}<div class="grow">${d.who ? `<span class="who">${esc(d.who)}</span> ` : ''}<span class="txt">${esc(C.disp(d))}</span><div class="tr" hidden>${esc(d.l1)}</div></div></div>`).join('')}</div></div><div class="btnrow"><button class="btn small" id="playall">Play all</button><button class="btn small ghost" id="showtr">Show translation</button></div>`;
      $('#showtr').onclick = () => { this.body.querySelectorAll('.tr').forEach(t => t.hidden = !t.hidden); };
      $('#playall').onclick = async () => { for (const d of ex.lines) { await new Promise(res => { AudioKit.play(C.code, d.l2, { locale: C.meta.locale, onend: res }); setTimeout(res, 12000); }); await new Promise(r => setTimeout(r, 350)); } };
      this.footer('Continue', () => { P.units[ex.unit.id] = Object.assign({}, P.units[ex.unit.id], { read: Date.now() }); this.next(); }, '<span class="kbhint">Enter ↵</span>');
    }
    r_speak(ex) {
      const s = ex.sentence;
      this.body.innerHTML = `${this.taskLabel('Say it')}<div class="row"><div class="prompt grow">${esc(C.disp(s))}</div>${spkBtn(C.code, s.l2)}</div><div class="sub">${esc(s.l1)}</div><div class="rec"><button class="spk big" id="rec" aria-label="Record"><svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 18v3" stroke="currentColor" stroke-width="2"/></svg></button><span class="muted" id="recstate">Hold to record, release to hear yourself</span></div>`;
      this.autoplay(s.l2);
      let mr = null, chunks = [], myUrl = null; const btn = $('#rec'), st = $('#recstate');
      const start = async e => { e.preventDefault(); if (mr) return; try { const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); mr = new MediaRecorder(stream); chunks = []; mr.ondataavailable = ev => chunks.push(ev.data); mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); const blob = new Blob(chunks, { type: mr.mimeType }); myUrl = URL.createObjectURL(blob); const a = new Audio(myUrl); a.play(); st.textContent = 'Playing you back. Then the model.'; a.onended = () => setTimeout(() => say(C.code, s.l2), 200); mr = null; }; mr.start(); btn.classList.add('on'); st.textContent = 'Recording…'; } catch (err) { st.textContent = 'Microphone not available'; } };
      const stop = e => { e.preventDefault(); if (mr && mr.state === 'recording') { mr.stop(); btn.classList.remove('on'); } };
      btn.onpointerdown = start; btn.onpointerup = stop; btn.onpointerleave = stop;
      this.footer('Good', () => { this.touch(ex.key, 3, false); this.next(); }, '<button class="btn ghost" id="again">Again</button>');
      $('#again').onclick = () => { this.touch(ex.key, 2, false); this.next(); };
    }

    /* ---- grading and feedback ---- */
    touch(key, grade, isNew) { if (!key) return; if (key[0] === 't') { const L = P.listen || (P.listen = { done: {}, pos: 0 }); const id = key.slice(2); if (L.done[id] == null || grade < 2) L.done[id] = grade >= 2 ? 1 : 0; Store.logReview(C.code, grade >= 2, (Date.now() - this.exT0) / 1000, false); return; } const card = P.cards[key] || FSRS.newCard(); if (card.suspended) return; P.cards[key] = Object.assign(FSRS.review(card, grade, Date.now(), S.retention), card.known && grade >= 3 ? {} : { known: undefined }); Store.logReview(C.code, grade >= 2, (Date.now() - this.exT0) / 1000, isNew); }
    resolve(ex, verdict, expected, note, given) {
      const elapsed = Date.now() - this.exT0; const grade = Gen.grade(verdict, elapsed, ex, this.hintUsed);
      this.total++; if (verdict !== 'wrong') this.correct++;
      const wasNew = !(cardOf(ex.key) && cardOf(ex.key).reps);
      if (ex.key) this.touch(ex.key, grade, wasNew);
      this.done.push({ key: ex.key, verdict });
      if (verdict === 'wrong' && ex.key && !this.requeued.has(ex.key) && this.mode !== 'placement') { this.requeued.add(ex.key); const again = Gen.forCard(C, P, S, ex.key, { easier: ex.type !== 'mc' && ex.type !== 'build' }); if (again) this.steps.splice(Math.min(this.steps.length, this.i + 3 + Math.floor(Math.random() * 3)), 0, again); }
      if (this.endless && this.i >= this.steps.length - 3) this.extend();
      this.feedbackBar(verdict, expected, note, given, ex);
    }
    extend() { let more = []; if (this.mode === 'listen') { const d = listenData[C.code]; if (d) more = Gen.listenSteps(d, P, 10); } else if (this.mode === 'review') more = Gen.review(C, P, S, 10); else if (this.mode === 'weak') more = Gen.weak(C, P, S, 10); else if (this.unit) more = Gen.practice(C, P, S, this.unit, 10); if (!more.length && this.unit) more = Gen.review(C, P, S, 10); this.steps.push(...more); }
    feedbackBar(verdict, expected, note, given, ex) {
      const ok = verdict === 'right';
      let big = '';
      if (verdict !== 'right' && expected) { const shown = (given && verdict === 'wrong' && ex.dir !== 'l1') ? Check.diffWords(given, expected).map(([w, st]) => `<span class="${st === 'miss' ? 'miss' : ''}">${esc(w)}</span>`).join(' ') : esc(expected); big = `<div class="big ${ex.dir === 'l1' ? '' : 'l2'}">${shown}</div>`; }
      else if (ok && ex.type === 'listen') big = `<div class="big l2">${esc(ex.reveal)}</div>`;
      const sub = note && note !== 'Spelling' && note !== 'Accents' && note !== 'Articles' && note !== 'Check the article' && note !== 'Romanised' ? `<div class="small">${esc(note)}</div>` : '';
      const why = ex.sentence && ex.sentence.grammar && C.grammar[ex.sentence.grammar] ? `<a href="#" data-why="${esc(ex.sentence.grammar)}">Why? · ${esc(C.grammar[ex.sentence.grammar].title)}</a>` : '';
      const credit = ex.tatoeba ? `<div class='small muted'>Recorded by ${esc(ex.by || 'a Tatoeba contributor')} · ${esc(ex.lic || '')}</div>` : '';
      const l1 = (ex.sentence && (verdict !== 'right' || ex.type === 'listen') && ex.dir !== 'l1') ? `<div class="en">${esc(ex.sentence.l1)}</div>` : (ex.item && verdict !== 'right' && ex.dir !== 'l1' && !ex.form ? `<div class="en">${esc(ex.item.l1)}</div>` : '');
      const headline = verdict === 'right' ? pick(['Correct', 'Yes', 'Right', 'Good']) : verdict === 'almost' ? (note === 'Accents' ? 'Right, mind the accents' : note === 'Check the article' || note === 'Articles' ? 'Right, mind the article' : note === 'Romanised' ? 'Right (romanised)' : 'Nearly, check the spelling') : 'Not quite';
      this.foot.innerHTML = `<div class="grow"><div class="feedback ${verdict}"><div class="head">${headline}</div>${big}${sub}${l1}${credit}${why ? `<div class="links">${why}</div>` : ''}</div><div class="row" style="margin-top:10px"><button class="btn ${ok ? 'good' : verdict === 'almost' ? 'primary' : 'again'} grow" id="go">Continue</button><span class="kbhint">Enter ↵</span></div></div>`;
      this.go = () => this.next(); const goBtn = $('#go'); goBtn.onclick = this.go; goBtn.disabled = true; this.lockUntil = Date.now() + 500; setTimeout(() => { goBtn.disabled = false; }, 500);
      this.foot.querySelectorAll('[data-why]').forEach(a => a.onclick = e => { e.preventDefault(); const g = C.grammar[a.dataset.why]; sheet(`<h2>${esc(g.title)}</h2>${MD.render(g.body)}`); });
      if (ok && S.autoAdvance > 0) { const delay = ex.type === 'listen' ? S.autoAdvance + 500 : S.autoAdvance; this.advT = setTimeout(() => { if (this.answered && this.go) this.go(); }, delay); }
    }
    next() { clearTimeout(this.advT); AudioKit.stop(); this.i++; Store.saveProgress(C.code); if (this.i >= this.steps.length) { if (this.endless) this.extend(); if (this.i >= this.steps.length) return this.finish(); } this.render(); }
    onKey(e) {
      if (e.target && (e.target.tagName === 'TEXTAREA') && e.key === 'Enter' && e.shiftKey) return;
      if (Date.now() < this.lockUntil && (e.key === 'Enter' || /^[1-9]$/.test(e.key))) { e.preventDefault(); return; }
      if (e.key === 'Enter') { e.preventDefault(); if (this.go) this.go(); return; }
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (/^[1-9]$/.test(e.key) && !this.answered) { const b = this.body.querySelectorAll('.choice')[+e.key - 1]; if (b && !b.dataset.l && !b.dataset.r) b.click(); }
      if (e.key === ' ' && this.body) { const b = this.body.querySelector('.spk'); if (b) { e.preventDefault(); b.click(); } }
    }
    finish() {
      document.removeEventListener('keydown', this.onKey); document.body.classList.remove('insession'); session = null; AudioKit.stop();
      const secs = Math.round((Date.now() - this.t0) / 1000);
      // unit completion
      let completedNow = null, levelDone = null;
      if (this.unit && !(P.units[this.unit.id] || {}).completed && unitComplete(C, P, this.unit)) { P.units[this.unit.id] = Object.assign({}, P.units[this.unit.id], { completed: Date.now() }); completedNow = this.unit; const lvl = C.unitsByLevel[this.unit.level]; if (lvl.every(u => (P.units[u.id] || {}).completed)) levelDone = this.unit.level; }
      const st = courseStats(C, P);
      const ms = P.meta.milestones; let milestone = null;
      for (const m of KNOWN_MILESTONES) if (st.known >= m && !ms['known' + m]) { ms['known' + m] = Date.now(); milestone = `${m} words known in ${C.meta.name}.`; }
      Store.saveProgress(C.code, true);
      const acc = this.total ? Math.round(100 * this.correct / this.total) : 0;
      const lines = [];
      if (completedNow) lines.push(`Unit “${esc(completedNow.title)}” is complete.`);
      if (levelDone) lines.push(`That finishes level ${esc(levelDone)}.`);
      if (milestone) lines.push(esc(milestone));
      const wrong = this.done.filter(d => d.verdict === 'wrong').map(d => d.key).filter(Boolean);
      const missed = Array.from(new Set(wrong)).map(k => k[0] === 'i' || k[0] === 'f' ? C.items[k.slice(2)] : k[0] === 'v' ? C.vocabWords[k.slice(2)] : null).filter(Boolean).slice(0, 8);
      const nu = nextUnit(C, P); const enc = encouragement(acc, this.total, st);
      setTitle('Done', '#/c/' + C.code); view.scrollTop = 0;
      const what = this.mode === 'lesson' && this.unit ? esc(this.unit.title) : this.mode === 'practice' ? 'Practice' : this.mode === 'review' ? 'Review' : this.mode === 'weak' ? 'Weak words' : this.mode === 'listen' ? 'Listening' : this.mode === 'script' ? 'Script' : this.mode === 'vocab' && this.set ? 'Vocabulary · ' + esc(this.set.title) : this.mode === 'vocabreview' ? 'Vocabulary review' : 'Session';
      view.innerHTML = `<div class="wrap fade summary"><div class="cap">${what}</div><div class="num">${acc}<span style="font-size:.5em;color:var(--muted)">%</span></div><p class="muted">${plural(this.total, 'answer')} · ${fmtMin(secs) === '0 min' ? secs + ' s' : fmtMin(secs)}</p><p class="enc">${enc}</p><p class="lines">${lines.join(' ')}</p>
        ${missed.length ? `<div class="lookagain"><h3>Worth another look</h3>${missed.map(it => `<div class="leech">${spkBtn(C.code, it.l2)}<span class="grow"><span class="l2">${esc(C.disp(it))}</span> <span class="muted">${esc(Gen.glossList(it.l1)[0])}</span></span></div>`).join('')}</div>` : ''}
        <div class="btnrow" style="justify-content:center">${this.mode === 'vocab' || this.mode === 'vocabreview' ? `${this.set && vocabSetStats(this.set).fresh ? `<a class="btn primary" href="#/c/${C.code}/vocab/${encodeURIComponent(this.set.id)}">Continue ${esc(this.set.title)}</a>` : ''}<a class="btn${this.set && vocabSetStats(this.set).fresh ? '' : ' primary'}" href="#/c/${C.code}/vocab">All sets</a>` : this.mode === 'lesson' || this.mode === 'practice' ? `<a class="btn primary" href="#/c/${C.code}/lesson/${nu.id}">${nu.id === (this.unit || {}).id ? 'Continue this unit' : 'Next: ' + esc(nu.title)}</a>` : `<a class="btn primary" href="#/c/${C.code}/lesson/${nu.id}">Lesson: ${esc(nu.title)}</a>`}${st.due ? `<a class="btn" href="#/c/${C.code}/review">Review ${st.due} due</a>` : ''}${this.mode === 'script' ? `<a class="btn" href="#/c/${C.code}/script/learn">Again</a>` : ''}${this.mode === 'listen' ? `<a class="btn" href="#/c/${C.code}/listen/go">Keep listening</a>` : ''}<a class="btn ghost" href="#/c/${C.code}">Done</a></div></div>`;
    }
  }
  // taps that arrive during a session's lockout never reach the exercise
  view.addEventListener('click', e => { if (session && Date.now() < session.lockUntil) { e.preventDefault(); e.stopPropagation(); } }, true);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function encouragement(acc, n, st) {
    if (n === 0) return 'Nothing answered this time.';
    if (acc >= 95) return pick(['Clean run.', 'Nothing got past you.', 'That was solid.']);
    if (acc >= 80) return pick(['Good work; the misses will come back soon.', 'Steady progress.', 'Most of it stuck.']);
    if (acc >= 60) return pick(['Useful session: the scheduler now knows what to bring back.', 'Hard material. It gets easier on the second pass.']);
    return pick(['A tough one. The words you missed are queued for tomorrow.', 'That stretched you, which is where learning happens.']);
  }

  /* ---------- placement ---------- */
  function placement() {
    setTitle('Placement', '#/c/' + C.code);
    const levels = C.levels.filter(l => (C.unitsByLevel[l.id] || []).length);
    let li = 0; let results = [];
    const intro = () => { view.innerHTML = `<div class="wrap fade"><h1>Where should you start?</h1><p>A few typed translations per level, from ${esc(levels[0].id)} upwards. The test stops at the first level where you miss too much and suggests a starting unit. Nothing is marked as known without your say-so.</p><div class="btnrow"><button class="btn primary" id="pstart">Begin</button><a class="btn ghost" href="#/c/${C.code}">Not now</a></div></div>`; $('#pstart').onclick = () => { AudioKit.unlock(); runLevel(); }; };
    const runLevel = () => {
      const L = levels[li]; const steps = Gen.placementBatch(C, L.id);
      const s = new Session('placement', steps, null);
      s.finish = function () { document.removeEventListener('keydown', this.onKey); session = null; const acc = this.total ? this.correct / this.total : 0; results.push({ level: L.id, acc }); if (acc >= 0.7 && li < levels.length - 1) { li++; runLevel(); } else outcome(); };
      // placement does not write to cards
      s.touch = () => { };
      session = s; s.render();
    };
    const outcome = () => {
      const passed = results.filter(r => r.acc >= 0.7).map(r => r.level);
      const startLevel = passed.length ? levels[Math.min(passed.length, levels.length - 1)] : levels[0];
      const startUnit = (C.unitsByLevel[startLevel.id] || [])[0];
      const table = results.map(r => `<li class="row"><span style="width:3em">${esc(r.level)}</span><span class="bar grow"><i style="width:${Math.round(r.acc * 100)}%"></i></span><span class="muted small">${Math.round(r.acc * 100)}%</span></li>`).join('');
      view.innerHTML = `<div class="wrap fade"><h1>Start at ${esc(startLevel.id)}</h1><ul class="list card">${table}</ul><p>${passed.length ? `You handled ${passed.join(', ')} comfortably. Starting at <b>${esc(startUnit.title)}</b> (${esc(startLevel.id)}) is sensible.` : 'Starting from the first unit will give you the firmest footing.'}</p>${passed.length ? `<p class="muted small">If you mark the earlier levels as known, their ${C.units.filter(u => passed.includes(u.level)).reduce((a, u) => a + u.items.length, 0)} words are scheduled as learnt and will come back for a check over the next weeks, so nothing is lost if some were lucky guesses.</p>` : ''}<div class="btnrow">${passed.length ? `<button class="btn primary" id="pmark">Mark ${passed.join(', ')} as known and start</button>` : ''}<a class="btn ${passed.length ? '' : 'primary'}" href="#/c/${C.code}/lesson/${startUnit.id}">Start at ${esc(startUnit.title)} without marking</a><a class="btn ghost" href="#/c/${C.code}">Decide later</a></div></div>`;
      const pm = $('#pmark'); if (pm) pm.onclick = () => { for (const u of C.units) if (passed.includes(u.level)) markUnitKnown(u); nav('#/c/' + C.code + '/lesson/' + startUnit.id); };
    };
    intro();
  }

  /* ---------- boot ---------- */
  applyTheme();
  document.addEventListener('pointerdown', () => AudioKit.unlock(), { once: true, capture: true });
  document.addEventListener('keydown', () => AudioKit.unlock(), { once: true, capture: true });
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', () => { for (const k in Store.S.progress) Store.saveProgress(k, true); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { navigator.serviceWorker.register('sw.js').catch(() => { }); }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });   // ask the browser not to evict progress under storage pressure
  // apply per-course display preference (marks on/off) by wrapping disp when a course loads
  const origLoad = SERMO.load; SERMO.load = async code => { const [c] = await Promise.all([origLoad(code), AudioKit.manifest(code)]); if (!c._wrapped) { c._wrapped = true; const d = c.disp; c.disp = x => (S.showMarks[code] === false ? (x && x.l2) || '' : d(x)); } return c; };
  route();
})();
