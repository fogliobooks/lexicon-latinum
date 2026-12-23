/* Ciao Gigi: Italian for ages 5–6. Audio first, pictures everywhere, tap only. */
(() => {
  const APP_BUILD = '2026-12-23.1';
  const L = KIDS.langs.it;
  const app = document.getElementById('app');
  const DAY = 864e5;
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (code, cls) => `<img class="${cls || 'pic'}" src="img/${code}.svg" alt="" draggable="false">`;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const STICKERS = ['1F31F', '1F984', '1F409', '1F388', '1F36D', '1F680', '1F308', '1F98B', '1F42C', '1F3A8', '1F99C', '1F3C6', '1F9C1', '1F340', '1F9AD', '1F981', '1F433', '1F3AA', '1F38F', '1F9DC', '1FA84', '1F9F8', '1F99A', '1F41D', '1F30B', '1F3B8', '1F451', '1F98A', '1F9CA', '1FAB4', '1F43A', '1F438', '1F41B', '1F43C', '1F428', '1F9A9', '1F40B', '1F334', '1F355', '1F369'];
  const ICON = {
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="#1F4E6B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#1F4E6B"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="#1E5631" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8v10a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/></svg>',
    again: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 11-3-6.2M20 4v5h-5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="3.2 2.7"/></svg>'
  };

  /* ---------- content index ---------- */
  const WORDS = {}; const TOPIC_OF = {};
  L.topics.forEach((t, ti) => { t.index = ti; t.words.forEach(w => { WORDS[w.id] = w; TOPIC_OF[w.id] = t; }); });
  function lessonsOf(t) {
    const n = t.words.length, h = Math.ceil(n / 2);
    return [{ n: 1, kind: 'words', words: t.words.slice(0, h) }, { n: 2, kind: 'words', words: t.words.slice(h) }, { n: 3, kind: 'sentences', words: t.words, sentences: t.sentences }];
  }

  /* ---------- progress (local only) ---------- */
  const KEY = 'kids.' + L.code;
  let P;
  function load() { try { P = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { P = null; } if (!P) P = {}; P.words = P.words || {}; P.lessons = P.lessons || {}; P.stickers = P.stickers || []; P.settings = Object.assign({ helper: true, unlockAll: false, intro: false }, P.settings || {}); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { } }
  const wp = id => P.words[id] || (P.words[id] = { seen: 0, ok: 0, bad: 0, box: 0, last: 0 });
  function mark(id, right) { const w = wp(id); w.seen++; if (right) { w.ok++; w.box = Math.min(5, w.box + 1); } else { w.bad++; w.box = Math.max(0, w.box - 1); } w.last = Date.now(); save(); }
  const known = id => (P.words[id] || { box: 0 }).box >= 2;
  const GAP = [0.5, 1, 3, 7, 14, 30];
  function dueWords(excludeTopic) {
    const now = Date.now();
    return Object.keys(P.words).filter(id => WORDS[id] && TOPIC_OF[id] !== excludeTopic && P.words[id].seen > 0 && now - P.words[id].last > GAP[P.words[id].box] * DAY)
      .sort((a, b) => P.words[a].last - P.words[b].last).map(id => WORDS[id]);
  }
  const lkey = (t, n) => t.id + '-' + n;
  const lessonDone = (t, n) => !!P.lessons[lkey(t, n)];
  const topicOpen = t => P.settings.unlockAll || t.index === 0 || lessonDone(L.topics[t.index - 1], 1);
  const lessonOpen = (t, n) => topicOpen(t) && (P.settings.unlockAll || n === 1 || lessonDone(t, n - 1));

  /* ---------- audio ---------- */
  let manifest = null; let el = null; let unlocked = false; let playing = null; let seq = 0;
  fetch('audio/manifest.json').then(r => r.json()).then(m => { manifest = m; }).catch(() => { });
  function ensureEl() { if (!el) { el = new Audio(); el.preload = 'auto'; el.setAttribute('playsinline', ''); } return el; }
  function unlock() { if (unlocked) return; unlocked = true; Sfx.unlock(); try { const a = ensureEl(); a.muted = true; a.src = 'data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCA'; a.play().catch(() => { }).finally(() => { a.muted = false; }); } catch (e) { } if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { } } }
  function clipUrl(kind, text) { const f = manifest && manifest[kind] && manifest[kind][text]; return f ? `audio/${kind}/${f}` : null; }
  function stop() { seq++; try { if (el) { el.pause(); el.onended = null; } } catch (e) { } if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) { } document.querySelectorAll('.speaker.playing').forEach(s => s.classList.remove('playing')); }
  function say(kind, text, btn) {
    stop(); const my = seq;
    if (btn) btn.classList.add('playing');
    const done = () => { if (btn) btn.classList.remove('playing'); };
    return new Promise(res => {
      const finish = () => { done(); res(); };
      const tts = () => {
        if (!window.speechSynthesis) return finish();
        const u = new SpeechSynthesisUtterance(text); u.lang = kind === 'en' ? 'en-US' : 'it-IT'; u.rate = kind === 'it-slow' ? 0.6 : 0.9;
        u.onend = finish; u.onerror = finish; try { speechSynthesis.speak(u); } catch (e) { finish(); }
      };
      const url = clipUrl(kind, text); if (!url) return tts();
      const a = ensureEl(); a.onended = () => { if (my === seq) finish(); else done(); }; a.onerror = () => { if (my === seq) tts(); else done(); };
      a.src = url; a.currentTime = 0; a.play().catch(() => { if (my === seq) tts(); else done(); });
    });
  }
  const it = (text, btn) => say('it', text, btn);
  const slow = (text, btn) => say('it-slow', text, btn);
  const saidOnce = {};
  function helper(text, always) { if (!P.settings.helper) return Promise.resolve(); if (!always) { saidOnce[text] = (saidOnce[text] || 0) + 1; if (saidOnce[text] > 2) return Promise.resolve(); } return say('en', text); }
  const praise = () => it(pick(L.praise));

  /* ---------- fx ---------- */
  function confetti(n) {
    const fx = document.getElementById('fx'); const cols = ['#FF6B6B', '#FFD166', '#7DD181', '#8ECAE6', '#CDB4DB', '#FFAFCC', '#F7A54A'];
    for (let i = 0; i < (n || 40); i++) { const d = document.createElement('i'); d.className = 'conf'; d.style.left = Math.random() * 100 + 'vw'; d.style.background = pick(cols); d.style.animationDelay = Math.random() * 0.4 + 's'; d.style.transform = `rotate(${rnd(360)}deg)`; fx.appendChild(d); setTimeout(() => d.remove(), 2200); }
  }

  /* ---------- rendering helpers ---------- */
  function render(html) { stop(); app.innerHTML = html; window.scrollTo(0, 0); }
  function stars(n, size) { return `<span class="stars">${[1, 2, 3].map(i => img('1F31F', (i <= n ? 'on' : ''))).join('')}</span>`; }
  const starsOf = (t, n) => (P.lessons[lkey(t, n)] || { stars: 0 }).stars;
  function go(hash) { location.hash = hash; }

  /* ---------- screens ---------- */
  function intro() {
    render(`<div class="intro">${Mascot('happy', 220)}<h1>Ciao!</h1><p>Tap Gigi to start</p><button class="okbtn" id="start">${img('1F44B')} Ciao!</button></div>`);
    const start = async () => { unlock(); Sfx.good(); P.settings.intro = true; save(); home(); await it('Ciao! Sono Gigi!'); await helper("Hello! I'm Gigi. Let's learn Italian together!", true); };
    document.getElementById('start').onclick = start; document.querySelector('.intro .gigi').onclick = start;
  }

  function home() {
    const tiles = L.topics.map(t => {
      const open = topicOpen(t); const done = [1, 2, 3].filter(n => lessonDone(t, n)).length;
      return `<button class="tile ${open ? '' : 'locked'}" data-t="${t.id}" style="--c:${t.color}" aria-label="${esc(t.title)}">${img(t.icon)}<span class="lbl">${esc(t.title)}</span>${stars(done)}${open ? '' : img('1F512', 'lock')}</button>`;
    }).join('');
    render(`<div class="hero">${Mascot('happy', 120)}<div class="bubble">Ciao!<small>Tap a picture to play</small></div></div>
      <div class="tiles">${tiles}</div>
      <div class="navrow"><button class="navbtn" id="book"><span class="ib">${img('1F31F', '')}</span>Stickers</button>
      <button class="navbtn hold" id="grown"><span class="ib ghost">${ICON.gear}</span><span class="ring"></span>Grown-ups</button></div>`);
    document.querySelector('.hero .gigi').onclick = () => { unlock(); it('Ciao! Sono Gigi!'); };
    document.querySelector('.bubble').onclick = () => { unlock(); helper('Tap a picture to start!', true); };
    app.querySelectorAll('.tile').forEach(b => b.onclick = async () => {
      unlock(); const t = L.topics.find(x => x.id === b.dataset.t);
      if (!topicOpen(t)) { Sfx.bad(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); return; }
      Sfx.tap(); it(t.it); go('#t/' + t.id);
    });
    document.getElementById('book').onclick = () => { unlock(); Sfx.tap(); go('#stickers'); };
    holdButton(document.getElementById('grown'), () => go('#grownups'));
    if (!saidOnce.home) { saidOnce.home = 1; }
  }

  function holdButton(b, fn) {
    let timer = null; const start = e => { e.preventDefault(); unlock(); b.classList.add('holding'); timer = setTimeout(() => { b.classList.remove('holding'); Sfx.good(); fn(); }, 1400); };
    const end = () => { b.classList.remove('holding'); if (timer) { clearTimeout(timer); timer = null; } };
    b.addEventListener('pointerdown', start); b.addEventListener('pointerup', end); b.addEventListener('pointerleave', end); b.addEventListener('pointercancel', end);
    b.addEventListener('click', () => { if (!saidOnce.hold) { saidOnce.hold = 1; helper('Hold the button for grown-ups.', true); } });
  }

  function topic(t) {
    const les = lessonsOf(t);
    const icons = [les[0].words[0].pic, les[1].words[0].pic, '1F4AC'];
    const path = les.map((l, i) => {
      const open = lessonOpen(t, l.n);
      return `${i ? '<span class="dots"></span>' : ''}<button class="lesson ${open ? '' : 'locked'}" data-n="${l.n}"><span class="n">${l.n}</span>${img(icons[i])}${open ? stars(starsOf(t, l.n)) : img('1F512', 'lock')}</button>`;
    }).join('');
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span>${Mascot('happy', 64)}</div>
      <div class="topichead"><div class="big" style="--c:${t.color}">${img(t.icon)}</div><div><h1>${esc(t.it)}</h1><p>${esc(t.title)}</p></div></div>
      <div class="path">${path}</div>`);
    document.getElementById('back').onclick = () => { Sfx.tap(); go('#'); };
    document.querySelector('.topichead').onclick = () => it(t.it);
    app.querySelectorAll('.lesson').forEach(b => b.onclick = () => {
      const n = +b.dataset.n; if (!lessonOpen(t, n)) { Sfx.bad(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); return; }
      Sfx.tap(); go(`#l/${t.id}/${n}`);
    });
  }

  function stickerBook() {
    const slots = P.stickers.map(s => `<div class="slot">${img(s.code)}</div>`).join('') + Array.from({ length: Math.max(0, 12 - P.stickers.length) }, () => '<div class="slot empty"></div>').join('');
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span>${Mascot(P.stickers.length ? 'cheer' : 'happy', 64)}</div>
      <div class="center">${P.stickers.length ? P.stickers.length + (P.stickers.length === 1 ? ' sticker' : ' stickers') : 'Finish a lesson to win a sticker!'}</div><div class="book">${slots}</div>`);
    document.getElementById('back').onclick = () => { Sfx.tap(); go('#'); };
    app.querySelectorAll('.slot:not(.empty)').forEach(s => s.onclick = () => { Sfx.pop(); s.classList.add('right'); setTimeout(() => s.classList.remove('right'), 500); });
  }

  function grownups() {
    const total = Object.keys(WORDS).length; const kn = Object.keys(P.words).filter(known).length; const seen = Object.keys(P.words).filter(id => WORDS[id]).length;
    const rows = L.topics.map(t => { const k = t.words.filter(w => known(w.id)).length; return `<div class="row"><span style="width:120px">${esc(t.title)}</span><span class="meter"><i style="width:${Math.round(100 * k / t.words.length)}%"></i></span><span>${k}/${t.words.length}</span></div>`; }).join('');
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span></div><div class="grown">
      <h1>For grown-ups</h1>
      <p>Ciao Gigi teaches Italian to 5- and 6-year-olds through pictures and voices only. Nothing needs to be read. Each lesson takes two or three minutes and ends with a sticker. There are no ads, no accounts and no internet needed after the first visit: everything, including progress, stays on this device.</p>
      <h2>Progress</h2>
      <div class="row"><span>Words met</span><b>${seen} of ${total}</b></div>
      <div class="row"><span>Words known well</span><b>${kn}</b></div>
      <div class="row"><span>Stickers</span><b>${P.stickers.length}</b></div>
      ${rows}
      <h2>Settings</h2>
      <div class="row"><span>English helper voice<br><small>Short spoken instructions like “Find it!”</small></span><button class="toggle ${P.settings.helper ? 'on' : ''}" id="helper" aria-label="helper voice"></button></div>
      <div class="row"><span>Unlock every topic<br><small>Otherwise topics open one after another</small></span><button class="toggle ${P.settings.unlockAll ? 'on' : ''}" id="unlock" aria-label="unlock all"></button></div>
      <div class="row"><span class="danger">Start over<br><small>Erases words, stars and stickers on this device</small></span><button class="ib" id="reset" style="color:#C8102E">${ICON.x}</button></div>
      <h2>Tips</h2>
      <p>Add the app to the Home Screen (Share → Add to Home Screen) so it opens full screen and works offline. Turn the sound up: the voices are the lesson. Sit together for the “Say it with me” steps and repeat the word out loud.</p>
      <h2>Credits</h2>
      <p>Words and sentences chosen for young beginners. Pictures: <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a> (CC BY-SA 4.0). Voices: Microsoft neural voices (Isabella for Italian, Ava for English). Gigi was drawn for this app. Build ${APP_BUILD}. The big-kids app is <a href="../sermo/">Sermo</a>.</p></div>`);
    document.getElementById('back').onclick = () => go('#');
    document.getElementById('helper').onclick = e => { P.settings.helper = !P.settings.helper; save(); e.target.classList.toggle('on', P.settings.helper); };
    document.getElementById('unlock').onclick = e => { P.settings.unlockAll = !P.settings.unlockAll; save(); e.target.classList.toggle('on', P.settings.unlockAll); };
    document.getElementById('reset').onclick = () => { if (confirm('Erase all progress on this device?') && confirm('Really start over? Stickers will be gone too.')) { localStorage.removeItem(KEY); load(); grownups(); } };
  }

  /* ---------- lesson building ---------- */
  function others(t, exclude, k, prefer) {
    const ex = new Set(exclude.map(w => w.id));
    let pool = (prefer || []).filter(w => !ex.has(w.id));
    if (pool.length < k) pool = pool.concat(shuffle(t.words.filter(w => !ex.has(w.id) && !pool.includes(w))));
    return shuffle(pool).slice(0, k);
  }
  const find = (t, w, prefer) => ({ type: 'find', w, choices: shuffle([w].concat(others(t, [w], 2, prefer))) });
  const bubbles = (t, w, prefer) => ({ type: 'bubbles', w, choices: shuffle([w].concat(others(t, [w], 3, prefer))) });
  const count = (t, w) => ({ type: 'count', w, pic: pick(['1F34E', '1F353', '1F34C', '2B50', '1F388', '1F41F', '1F338']), choices: shuffle([w].concat(others(t, [w], 2))) });
  function buildSteps(t, n) {
    const les = lessonsOf(t)[n - 1]; const S = [];
    const isNum = t.id === 'numeri';
    const q = (w, prefer) => isNum && Math.random() < 0.5 ? count(t, w) : find(t, w, prefer);
    if (les.kind === 'words') {
      const W = les.words; const seenSoFar = [];
      W.forEach((w, i) => {
        S.push({ type: 'meet', w }); seenSoFar.push(w);
        if (i === 1) S.push(q(W[1], seenSoFar));
        else if (i === 2) { S.push(q(W[0], seenSoFar)); S.push(q(W[2], seenSoFar)); }
        else if (i >= 3) S.push(q(w, seenSoFar));
        if (i === 2 || (i === W.length - 1 && W.length < 4)) S.push({ type: 'say', text: W[Math.min(1, W.length - 1)].it, pics: [W[Math.min(1, W.length - 1)].pic] });
      });
      S.push(q(W[W.length >= 3 ? 1 : 0], W));
      S.push({ type: 'match', words: shuffle(W).slice(0, 3) });
      S.push(bubbles(t, pick(W), W));
    } else {
      const W = les.words; const SS = les.sentences;
      S.push(find(t, pick(W))); S.push(find(t, pick(W)));
      SS.forEach((s, i) => { S.push({ type: 'hear', s }); S.push({ type: 'scene', s, choices: shuffle([s].concat(shuffle(SS.filter(x => x !== s)).slice(0, 2))) }); if (i % 2 === 0) S.push({ type: 'say', text: s.it, pics: s.pics, sentence: true }); });
      S.push({ type: 'match', words: shuffle(W).slice(0, 3) });
      S.push(bubbles(t, pick(W), W));
    }
    // a little review from earlier topics, when something is due
    const due = dueWords(t).slice(0, 2);
    due.forEach((w, i) => { const at = Math.min(S.length - 2, 3 + i * 4); S.splice(at, 0, find(TOPIC_OF[w], w)); });
    return S;
  }

  /* ---------- lesson play ---------- */
  let S = null;
  function startLesson(t, n) {
    S = { t, n, steps: buildSteps(t, n), i: 0, wrong: 0, firstTry: true, busy: false };
    renderStep();
  }
  function lessonBar() {
    const pct = Math.round(100 * S.i / S.steps.length);
    return `<div class="bar"><button class="ib ghost" id="quit">${ICON.x}</button><div class="progress"><i style="width:${pct}%"></i></div>${Mascot('happy', 56)}</div>`;
  }
  function next() { S.i++; S.firstTry = true; S.busy = false; if (S.i >= S.steps.length) finish(); else renderStep(); }
  function renderStep() {
    const st = S.steps[S.i];
    const body = { meet, find: findEx, count: countEx, hear, scene: sceneEx, say: sayEx, match: matchEx, bubbles: bubblesEx }[st.type];
    render(lessonBar() + '<div class="stage" id="stage"></div>');
    document.getElementById('quit').onclick = () => { Sfx.tap(); go('#t/' + S.t.id); };
    body(st, document.getElementById('stage'));
  }
  async function right(w, el, after) {
    if (S.busy) return; S.busy = true; Sfx.good(); if (el) el.classList.add('right'); confetti(30);
    if (w) mark(w.id, S.firstTry);
    document.querySelectorAll('.choice:not(.right),.bub:not(.pop)').forEach(c => { c.style.opacity = .35; c.style.pointerEvents = 'none'; });
    if (after) await after(); await praise(); await wait(250); next();
  }
  async function wrong(el, replay) {
    if (S.busy) return; S.busy = true; S.wrong++; const wasFirst = S.firstTry; S.firstTry = false; Sfx.bad();
    if (el) { el.classList.add('wrong'); el.style.pointerEvents = 'none'; }
    await helper('Try again!', true); if (replay) await replay();
    const wrongs = document.querySelectorAll('.choice.wrong,.bub.wrong').length;
    if (wrongs >= 2 || !wasFirst) { const r = document.querySelector('[data-right="1"]'); if (r) r.classList.add('hint'); }
    S.busy = false;
  }
  const speakerBtn = (id, small) => `<button class="speaker ${small ? 'small' : ''}" id="${id}" aria-label="hear it">${ICON.speaker}</button>`;
  const turtleBtn = id => `<button class="turtle" id="${id}" aria-label="slowly">${img('1F422', '')}</button>`;
  const nextBtn = () => `<button class="next hidden" id="next" aria-label="next">${ICON.next}</button>`;
  function armNext(fn, delay) { const b = document.getElementById('next'); setTimeout(() => b.classList.remove('hidden'), delay || 700); b.onclick = () => { Sfx.tap(); fn(); }; }

  function meet(st, el) {
    const w = st.w;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}${turtleBtn('tu')}</div><button class="bigcard" id="card">${img(w.pic)}</button><div class="word">${esc(w.it)}</div>${nextBtn()}`;
    const play = () => it(w.it, document.getElementById('sp'));
    document.getElementById('card').onclick = play; document.getElementById('sp').onclick = play;
    document.getElementById('tu').onclick = () => slow(w.it, document.getElementById('sp'));
    (async () => { await helper('Tap it to hear the word.'); await play(); })();
    wp(w.id).seen++; save();
    armNext(next, 900);
  }
  function findEx(st, el) {
    const w = st.w;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}</div><div class="choices three">${st.choices.map(c => `<button class="choice" data-id="${c.id}" ${c.id === w.id ? 'data-right="1"' : ''}>${img(c.pic)}</button>`).join('')}</div>`;
    const play = () => it(w.it, document.getElementById('sp'));
    document.getElementById('sp').onclick = play;
    (async () => { await helper('Find it!'); await play(); })();
    el.querySelectorAll('.choice').forEach(c => c.onclick = () => c.dataset.id === w.id ? right(w, c) : wrong(c, play));
  }
  function countEx(st, el) {
    const w = st.w;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp', true)}<div class="word small">Quanti?</div></div><div class="countbox">${Array.from({ length: w.count }, () => img(st.pic)).join('')}</div>
      <div class="choices three">${st.choices.map(c => `<button class="choice" data-id="${c.id}" ${c.id === w.id ? 'data-right="1"' : ''}><span class="digit">${c.count}</span></button>`).join('')}</div>`;
    const play = () => it('Quanti?', document.getElementById('sp'));
    document.getElementById('sp').onclick = play;
    (async () => { await helper('How many?'); await play(); })();
    el.querySelectorAll('.choice').forEach(c => c.onclick = () => c.dataset.id === w.id ? right(w, c, () => it(w.it)) : wrong(c));
  }
  const sceneHtml = (s, big) => `<div class="scene ${big ? 'big' : ''}">${s.pics.map(p => img(p)).join('')}</div>`;
  function hear(st, el) {
    const s = st.s;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}${turtleBtn('tu')}</div><button class="bigcard" id="card" style="aspect-ratio:auto;padding:22px;width:min(88vw,420px)">${sceneHtml(s, true)}</button><div class="word small">${esc(s.it)}</div>${nextBtn()}`;
    const play = () => it(s.it, document.getElementById('sp'));
    document.getElementById('card').onclick = play; document.getElementById('sp').onclick = play;
    document.getElementById('tu').onclick = () => slow(s.it, document.getElementById('sp'));
    (async () => { await helper('Listen!'); await play(); })();
    armNext(next, 1200);
  }
  function sceneEx(st, el) {
    const s = st.s;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}</div><div class="choices" style="grid-template-columns:1fr">${st.choices.map((c, i) => `<button class="choice scene" data-i="${i}" ${c === s ? 'data-right="1"' : ''}>${sceneHtml(c)}</button>`).join('')}</div>`;
    const play = () => it(s.it, document.getElementById('sp'));
    document.getElementById('sp').onclick = play;
    (async () => { await helper('Which picture?'); await play(); })();
    el.querySelectorAll('.choice').forEach(c => c.onclick = () => st.choices[+c.dataset.i] === s ? right(null, c) : wrong(c, play));
  }
  function sayEx(st, el) {
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}${turtleBtn('tu')}</div><div class="bigcard" style="aspect-ratio:auto;padding:22px;width:min(88vw,420px)">${sceneHtml({ pics: st.pics }, true)}</div>
      <div class="word ${st.sentence ? 'small' : ''}">${esc(st.text)}</div><div class="prompt">${Mascot('think', 72)}</div><button class="okbtn" id="ok">${img('1F44D', '')} Fatto!</button>`;
    const play = () => it(st.text, document.getElementById('sp'));
    document.getElementById('sp').onclick = play; document.getElementById('tu').onclick = () => slow(st.text, document.getElementById('sp'));
    (async () => { await helper('Say it with me!'); await play(); await wait(1500); await slow(st.text, document.getElementById('sp')); })();
    document.getElementById('ok').onclick = async () => { if (S.busy) return; S.busy = true; Sfx.good(); confetti(20); await praise(); next(); };
  }
  function matchEx(st, el) {
    const cards = shuffle(st.words.concat(st.words));
    el.innerHTML = `<div class="prompt"><div class="word small">Trova le coppie!</div></div><div class="memory">${cards.map((w, i) => `<button class="mcard" data-i="${i}" data-id="${w.id}"><span class="f back">${img('2753', '')}</span><span class="f front">${img(w.pic, '')}</span></button>`).join('')}</div>`;
    helper('Find the pairs!');
    let open = []; let lock = false; let done = 0;
    el.querySelectorAll('.mcard').forEach(c => c.onclick = async () => {
      if (lock || c.classList.contains('open') || c.classList.contains('done')) return;
      c.classList.add('open'); Sfx.flip(); it(WORDS[c.dataset.id].it); open.push(c);
      if (open.length === 2) {
        lock = true; const [a, b] = open; open = [];
        if (a.dataset.id === b.dataset.id) { await wait(500); a.classList.add('done'); b.classList.add('done'); a.classList.remove('open'); b.classList.remove('open'); Sfx.good(); mark(a.dataset.id, true); done++; lock = false; if (done === st.words.length) { confetti(40); await praise(); next(); } }
        else { await wait(900); a.classList.remove('open'); b.classList.remove('open'); lock = false; }
      }
    });
  }
  function bubblesEx(st, el) {
    const w = st.w; const pos = [[6, 4], [52, 12], [10, 52], [56, 56]];
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}</div><div class="sky">${st.choices.map((c, i) => `<button class="bub" data-id="${c.id}" ${c.id === w.id ? 'data-right="1"' : ''} style="left:${pos[i][0]}%;top:${pos[i][1]}%;animation-delay:${-i * 0.7}s">${img(c.pic, '')}</button>`).join('')}</div>`;
    const play = () => it(w.it, document.getElementById('sp'));
    document.getElementById('sp').onclick = play;
    (async () => { await helper('Find it!'); await play(); })();
    el.querySelectorAll('.bub').forEach(b => b.onclick = () => { if (b.dataset.id === w.id) { Sfx.pop(); b.classList.add('pop'); right(w, null); } else wrong(b, play); });
  }

  function finish() {
    const t = S.t, n = S.n; const st = S.wrong === 0 ? 3 : S.wrong <= 2 ? 2 : 1;
    const k = lkey(t, n); const prev = P.lessons[k];
    P.lessons[k] = { stars: Math.max(st, prev ? prev.stars : 0), at: Date.now() };
    const used = new Set(P.stickers.map(s => s.code)); const fresh = STICKERS.filter(c => !used.has(c));
    const code = pick(fresh.length ? fresh : STICKERS); P.stickers.push({ code, lesson: k, at: Date.now() }); save();
    const nextOpen = n < 3 ? lessonOpen(t, n + 1) : (L.topics[t.index + 1] && topicOpen(L.topics[t.index + 1]));
    const nextHash = n < 3 ? `#l/${t.id}/${n + 1}` : (L.topics[t.index + 1] ? '#t/' + L.topics[t.index + 1].id : '#');
    render(`<div class="stage"><div class="done">${Mascot('cheer', 150)}<h1>Bravissimo!</h1><div class="starrow">${[1, 2, 3].map(i => img('1F31F', i <= st ? 'on' : '')).join('')}</div>
      <div class="sticker">${img(code, '')}</div>
      <div class="btnrow"><button class="ib" id="home">${ICON.home}</button><button class="ib" id="again">${ICON.again}</button>${nextOpen ? `<button class="ib go" id="go">${ICON.next}</button>` : ''}</div></div></div>`);
    Sfx.fanfare(); confetti(80);
    (async () => { await wait(400); await helper("You did it! Here's a sticker!", true); await it(pick(L.praise)); })();
    document.getElementById('home').onclick = () => { Sfx.tap(); go('#'); };
    document.getElementById('again').onclick = () => { Sfx.tap(); startLesson(t, n); };
    const g = document.getElementById('go'); if (g) g.onclick = () => { Sfx.tap(); go(nextHash); };
    document.querySelector('.sticker').onclick = () => { Sfx.pop(); confetti(30); };
  }

  /* ---------- routing ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    if (!P.settings.intro) return intro();
    const [a, b, c] = h.split('/');
    if (a === 't' && L.topics.find(t => t.id === b)) return topic(L.topics.find(t => t.id === b));
    if (a === 'l') { const t = L.topics.find(x => x.id === b); const n = +c; if (t && n >= 1 && n <= 3 && lessonOpen(t, n)) return startLesson(t, n); return go('#'); }
    if (a === 'stickers') return stickerBook();
    if (a === 'grownups') return grownups();
    home();
  }
  load();
  window.addEventListener('hashchange', route);
  document.addEventListener('pointerdown', unlock, { once: true });
  route();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  window.KidsApp = { P, build: APP_BUILD, buildSteps, L };
})();
