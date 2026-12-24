/* Ciao Gigi: Italian for ages 5–6. Audio first, pictures everywhere, tap only. */
(() => {
  const APP_BUILD = '2026-12-25.1';
  const L = KIDS.langs.it;
  const app = document.getElementById('app');
  const DAY = 864e5;
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (code, cls) => `<img class="${cls || 'pic'}" src="img/${code}.svg" alt="" draggable="false">`;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  /* Real photos for real things (animals, food, objects); drawings for everything else. */
  const PHOTOS = new Set(KIDS.photos || []);
  const wpic = (w, cls) => P.settings.photos && PHOTOS.has(w.id) ? `<img class="${cls === undefined ? 'pic' : cls} photo" src="photo/${w.id}.jpg" alt="" draggable="false">` : img(w.pic, cls);
  const STICKERS = ['1F31F', '1F984', '1F409', '1F388', '1F36D', '1F680', '1F308', '1F98B', '1F42C', '1F3A8', '1F99C', '1F3C6', '1F9C1', '1F340', '1F9AD', '1F981', '1F433', '1F3AA', '1F38F', '1F9DC', '1FA84', '1F9F8', '1F99A', '1F41D', '1F30B', '1F3B8', '1F451', '1F98A', '1F9CA', '1FAB4', '1F43A', '1F438', '1F41B', '1F43C', '1F428', '1F9A9', '1F40B', '1F334', '1F355', '1F369'];
  const BOOKS = ['1F4D5', '1F4D7', '1F4D8', '1F4D9', '1F4D4'];
  /* Everything Gigi says in English: long, slow and friendly. Also shown in a speech bubble. */
  const H = {
    intro: "Hello! I'm Gigi the cat. Let's learn some Italian words together. Tap a picture to begin!",
    home: 'Tap a picture to start a lesson.',
    wrong: 'Not that one. Try again!',
    wrong2: "Nearly! It's the picture that's moving.",
    done: "Hooray, you did it! You've earned a sticker. Well done!",
    trophy: "Wow! You've earned a trophy! Amazing!",
    story: "Story time! Let's read a story together. Tap the arrow to turn the page.",
    storyEnd: 'The end! What a lovely story. Well done for listening!',
    newStory: 'A new story is ready for you! Tap the book to read it.',
    storyLocked: "This book isn't open yet. Finish a few more lessons, and it will unlock!",
    stickers: 'Here are all your stickers! Tap them if you like.',
    trophies: 'Here are your trophies! Keep going to win more.',
    hold: 'Hold the button for grown-ups.',
    locked: "Hold on, this one isn't open yet. Finish the one before it first!"
  };
  /* What Gigi says at the start of each activity: the whole explanation the first time it comes up in a lesson,
     a short reminder after that. Always followed by the Italian. */
  const CUE = {
    meet: ["Here's a new word! Listen to Gigi.", "Here's another new word. Listen!"],
    find: ["Now it's your turn! Listen, and tap the picture you hear.", 'Listen, and tap the picture.'],
    hear: ['Gigi is going to say a little sentence. Look at the picture, and listen.', "Here's another sentence. Listen!"],
    scene: ['Which picture goes with the sentence? Listen, and tap it.', 'Which picture is it? Listen, and tap.'],
    say: ['Now you say it! Listen to Gigi, and say it out loud. Then tap the thumbs up.', 'Your turn to say it! Then tap the thumbs up.'],
    count: ["Let's count together! How many can you see? Tap the number.", 'How many this time? Tap the number.'],
    match: ["Let's play a memory game! Tap two cards, and try to find the matching pictures.", "Let's play a memory game! Tap two cards, and try to find the matching pictures."],
    bubbles: ['Look at all the bubbles! Listen, then pop the one you hear.', 'Look at all the bubbles! Listen, then pop the one you hear.']
  };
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
  L.stories.forEach((s, i) => { s.index = i; s.book = BOOKS[i % BOOKS.length]; });
  function lessonsOf(t) {
    const n = t.words.length, h = Math.ceil(n / 2);
    return [{ n: 1, kind: 'words', words: t.words.slice(0, h) }, { n: 2, kind: 'words', words: t.words.slice(h) }, { n: 3, kind: 'sentences', words: t.words, sentences: t.sentences }];
  }

  /* ---------- progress (local only) ---------- */
  const KEY = 'kids.' + L.code;
  let P;
  function load() { try { P = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { P = null; } if (!P) P = {}; P.words = P.words || {}; P.lessons = P.lessons || {}; P.stickers = P.stickers || []; P.stories = P.stories || {}; P.trophies = P.trophies || []; P.settings = Object.assign({ helper: true, unlockAll: false, intro: false, photos: true }, P.settings || {}); }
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
  const lessonsDone = () => Object.keys(P.lessons).length;
  const topicDone = t => [1, 2, 3].every(n => lessonDone(t, n));
  const topicOpen = t => P.settings.unlockAll || t.index === 0 || lessonDone(L.topics[t.index - 1], 1);
  const lessonOpen = (t, n) => topicOpen(t) && (P.settings.unlockAll || n === 1 || lessonDone(t, n - 1));
  /* a new book every three lessons, the first one after the very first lesson */
  const storyNeeds = s => 1 + 3 * s.index;
  const storyOpen = s => P.settings.unlockAll || lessonsDone() >= storyNeeds(s);
  const storyRead = s => !!(P.stories[s.id] && P.stories[s.id].read);
  const newStories = () => L.stories.filter(s => storyOpen(s) && !storyRead(s));

  /* ---------- trophies ---------- */
  const TROPHIES = [{ id: 'first', title: 'First lesson', pic: '1F3C5', test: () => lessonsDone() >= 1 }]
    .concat(L.topics.map(t => ({ id: 't-' + t.id, title: t.title, pic: '1F3C6', badge: t.icon, color: t.color, test: () => topicDone(t) })))
    .concat([
      { id: 'stickers10', title: '10 stickers', pic: '1F947', badge: '1F31F', test: () => P.stickers.length >= 10 },
      { id: 'stories3', title: '3 stories', pic: '1F947', badge: '1F4DA', test: () => L.stories.filter(storyRead).length >= 3 },
      { id: 'stories-all', title: 'Every story', pic: '1F3C6', badge: '1F4DA', color: '#CDB4DB', test: () => L.stories.every(storyRead) },
      { id: 'stars30', title: '30 stars', pic: '1F947', badge: '2B50', test: () => Object.values(P.lessons).reduce((a, l) => a + (l.stars || 0), 0) >= 30 },
      { id: 'all', title: 'Every topic', pic: '1F3C6', badge: '1F451', color: '#FFE08A', test: () => L.topics.every(topicDone) }
    ]);
  function checkTrophies() { const got = new Set(P.trophies.map(t => t.id)); const fresh = TROPHIES.filter(t => !got.has(t.id) && t.test()); fresh.forEach(t => P.trophies.push({ id: t.id, at: Date.now() })); if (fresh.length) save(); return fresh; }
  const trophyHtml = (t, size) => `<span class="trophy" style="--c:${t.color || '#FFE08A'}">${img(t.pic, '')}${t.badge ? img(t.badge, 'badge') : ''}</span>`;

  /* ---------- speech ----------
     Everything spoken goes through speak(): one line at a time, a new line always replaces the one before,
     and it always settles. Nothing on screen waits for a sound that might never come, and no tap is ever
     refused because Gigi is still talking.
     parts: ['it', text] | ['it-slow', text] | ['en', text] | a pause in milliseconds | a function to run on the way */
  let line = 0; let nudgeT = 0;
  const unlock = () => Voice.unlock();
  function glow(kind) {
    document.querySelectorAll('.playing').forEach(e => e.classList.remove('playing'));
    const e = kind && document.getElementById(kind === 'en' ? 'gsay' : 'sp'); if (e) e.classList.add('playing');
  }
  function hush() { line++; clearTimeout(nudgeT); Voice.stop(); glow(null); }
  async function speak(parts) {
    const my = ++line; clearTimeout(nudgeT); Voice.stop(); glow(null);
    for (const p of parts) {
      if (typeof p === 'number') { await wait(p); if (my !== line) return false; continue; }
      if (typeof p === 'function') { p(); continue; }
      if (p[0] === 'en' && !P.settings.helper) continue;
      glow(p[0]); await Voice.play(p[0], p[1]);
      if (my !== line) return false;
      glow(null);
    }
    return true;
  }
  const IT = text => ['it', text], EN = text => ['en', text];
  const it = text => speak([IT(text)]);
  const slow = text => speak([['it-slow', text]]);
  const helper = text => speak([EN(text)]);
  /* Gigi with a speech bubble: spoken and written. Tapping it says it again, and then whatever goes with it. */
  const gigiSays = (text, mood) => `<button class="gsay" id="gsay">${Mascot(mood || 'happy', 72)}<span class="gtxt">${esc(text)}</span></button>`;
  function wireGigi(parts) { const g = document.getElementById('gsay'); if (!g) return; const text = g.querySelector('.gtxt').textContent; g.onclick = () => speak([EN(text)].concat(parts || [])); }

  /* ---------- fx ---------- */
  function confetti(n) {
    const fx = document.getElementById('fx'); const cols = ['#FF6B6B', '#FFD166', '#7DD181', '#8ECAE6', '#CDB4DB', '#FFAFCC', '#F7A54A'];
    for (let i = 0; i < (n || 40); i++) { const d = document.createElement('i'); d.className = 'conf'; d.style.left = Math.random() * 100 + 'vw'; d.style.background = pick(cols); d.style.animationDelay = Math.random() * 0.4 + 's'; d.style.transform = `rotate(${rnd(360)}deg)`; fx.appendChild(d); setTimeout(() => d.remove(), 2200); }
  }

  /* ---------- rendering helpers ---------- */
  let screen = 0;   // goes up with every screen, so late-arriving speech can tell that its screen has gone
  function render(html) { hush(); screen++; app.innerHTML = html; window.scrollTo(0, 0); }
  function stars(n) { return `<span class="stars">${[1, 2, 3].map(i => img('1F31F', (i <= n ? 'on' : ''))).join('')}</span>`; }
  const starsOf = (t, n) => (P.lessons[lkey(t, n)] || { stars: 0 }).stars;
  function go(hash) { location.hash = hash; }
  function shakeNo(b) { Sfx.bad(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); }

  /* ---------- screens ---------- */
  function intro() {
    render(`<div class="intro">${Mascot('happy', 220)}<h1>Ciao!</h1><p>Tap Gigi to start</p><button class="okbtn" id="start">${img('1F44B')} Ciao!</button></div>`);
    const start = () => { unlock(); Sfx.good(); P.settings.intro = true; save(); home(); speak([200, IT('Ciao! Sono Gigi!'), 300, EN(H.intro)]); };
    document.getElementById('start').onclick = start; document.querySelector('.intro .gigi').onclick = start;
  }

  function home() {
    const fresh = newStories();
    const tiles = L.topics.map(t => {
      const open = topicOpen(t); const done = [1, 2, 3].filter(n => lessonDone(t, n)).length;
      return `<button class="tile ${open ? '' : 'locked'}" data-t="${t.id}" style="--c:${t.color}" aria-label="${esc(t.title)}">${img(t.icon)}<span class="lbl">${esc(t.title)}</span>${stars(done)}${open ? '' : img('1F512', 'lock')}${topicDone(t) ? img('1F3C6', 'cup') : ''}</button>`;
    }).join('');
    render(`<div class="hero">${Mascot(fresh.length ? 'cheer' : 'happy', 120)}<button class="bubble" id="hb">${fresh.length ? 'Una storia nuova!' : 'Ciao!'}<small>${fresh.length ? 'A new story is ready. Tap the book!' : 'Tap a picture to play'}</small></button></div>
      ${fresh.length ? `<button class="newbook" id="newbook" style="--c:#FFE08A">${img(fresh[0].book, 'book')}<span class="scene small">${fresh[0].cover.map(p => img(p)).join('')}</span><span class="lbl">${esc(fresh[0].title)}</span></button>` : ''}
      <div class="navrow"><button class="navbtn" id="books"><span class="ib">${img('1F4DA', '')}</span>Stories</button><button class="navbtn" id="book"><span class="ib">${img('1F31F', '')}</span>Stickers</button><button class="navbtn" id="cups"><span class="ib">${img('1F3C6', '')}</span>Trophies</button>
      <button class="navbtn hold" id="grown"><span class="ib ghost">${ICON.gear}</span><span class="ring"></span>Grown-ups</button></div>
      <div class="tiles">${tiles}</div>`);
    document.querySelector('.hero .gigi').onclick = () => { unlock(); it('Ciao! Sono Gigi!'); };
    document.getElementById('hb').onclick = () => { unlock(); helper(fresh.length ? H.newStory : H.home); };
    const nb = document.getElementById('newbook'); if (nb) nb.onclick = () => { unlock(); Sfx.tap(); go('#s/' + fresh[0].id); };
    app.querySelectorAll('.tile').forEach(b => b.onclick = async () => {
      unlock(); const t = L.topics.find(x => x.id === b.dataset.t);
      if (!topicOpen(t)) { shakeNo(b); helper(H.locked); return; }
      Sfx.tap(); go('#t/' + t.id);
    });
    document.getElementById('books').onclick = () => { unlock(); Sfx.tap(); go('#stories'); };
    document.getElementById('book').onclick = () => { unlock(); Sfx.tap(); go('#stickers'); };
    document.getElementById('cups').onclick = () => { unlock(); Sfx.tap(); go('#trophies'); };
    holdButton(document.getElementById('grown'), () => go('#grownups'));
  }

  function holdButton(b, fn) {
    let timer = null; const start = e => { e.preventDefault(); unlock(); b.classList.add('holding'); timer = setTimeout(() => { b.classList.remove('holding'); Sfx.good(); fn(); }, 1400); };
    const end = () => { b.classList.remove('holding'); if (timer) { clearTimeout(timer); timer = null; } };
    b.addEventListener('pointerdown', start); b.addEventListener('pointerup', end); b.addEventListener('pointerleave', end); b.addEventListener('pointercancel', end);
    b.addEventListener('click', () => helper(H.hold));
  }

  function topic(t) {
    const les = lessonsOf(t);
    const icons = [wpic(les[0].words[0]), wpic(les[1].words[0]), img('1F4AC')];
    const path = les.map((l, i) => {
      const open = lessonOpen(t, l.n);
      return `${i ? '<span class="dots"></span>' : ''}<button class="lesson ${open ? '' : 'locked'}" data-n="${l.n}"><span class="n">${l.n}</span>${icons[i]}${open ? stars(starsOf(t, l.n)) : img('1F512', 'lock')}</button>`;
    }).join('');
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span>${Mascot('happy', 64)}</div>
      <div class="topichead"><div class="big" style="--c:${t.color}">${img(t.icon)}</div><div><h1>${esc(t.it)}</h1><p>${esc(t.title)}</p></div></div>
      <div class="path">${path}</div>`);
    document.getElementById('back').onclick = () => { Sfx.tap(); go('#'); };
    document.querySelector('.topichead').onclick = () => it(t.it);
    speak([250, IT(t.it)]);
    app.querySelectorAll('.lesson').forEach(b => b.onclick = () => {
      const n = +b.dataset.n; if (!lessonOpen(t, n)) { shakeNo(b); helper(H.locked); return; }
      Sfx.tap(); go(`#l/${t.id}/${n}`);
    });
  }

  function stickerBook() {
    const slots = P.stickers.map(s => `<div class="slot">${img(s.code)}</div>`).join('') + Array.from({ length: Math.max(0, 12 - P.stickers.length) }, () => '<div class="slot empty"></div>').join('');
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span></div>
      ${gigiSays(P.stickers.length ? H.stickers : 'Finish a lesson to win your first sticker!', P.stickers.length ? 'cheer' : 'happy')}
      <div class="center">${P.stickers.length ? P.stickers.length + (P.stickers.length === 1 ? ' sticker' : ' stickers') : ''}</div><div class="book">${slots}</div>`);
    document.getElementById('back').onclick = () => { Sfx.tap(); go('#'); };
    wireGigi(); helper(P.stickers.length ? H.stickers : 'Finish a lesson to win your first sticker!');
    app.querySelectorAll('.slot:not(.empty)').forEach(s => s.onclick = () => { Sfx.pop(); s.classList.add('right'); setTimeout(() => s.classList.remove('right'), 500); });
  }

  function trophyRoom() {
    const got = new Set(P.trophies.map(t => t.id));
    const cups = TROPHIES.map(t => `<div class="cup ${got.has(t.id) ? 'won' : 'notyet'}" title="${esc(t.title)}">${trophyHtml(t)}<span class="lbl">${esc(t.title)}</span></div>`).join('');
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span></div>
      ${gigiSays(got.size ? H.trophies : 'Finish a lesson to win your first trophy!', got.size ? 'cheer' : 'happy')}
      <div class="center">${got.size} of ${TROPHIES.length}</div><div class="shelf">${cups}</div>`);
    document.getElementById('back').onclick = () => { Sfx.tap(); go('#'); };
    wireGigi(); helper(got.size ? H.trophies : 'Finish a lesson to win your first trophy!');
    app.querySelectorAll('.cup.won').forEach(c => c.onclick = () => { Sfx.fanfare(); confetti(20); c.classList.add('right'); setTimeout(() => c.classList.remove('right'), 500); });
  }

  function celebrate(trophies, after) {
    if (!trophies.length) return after && after();
    const t = trophies[0];
    const ov = document.createElement('div'); ov.className = 'overlay';
    ov.innerHTML = `<div class="cele">${Mascot('cheer', 130)}<h1>Un trofeo!</h1><div class="bigcup">${trophyHtml(t)}</div><div class="lbl">${esc(t.title)}</div><button class="okbtn" id="okc">${img('1F3C6', '')} Evviva!</button></div>`;
    document.body.appendChild(ov); Sfx.fanfare(); confetti(80);
    speak([500, IT('Un trofeo!'), 250, EN(H.trophy)]);
    ov.querySelector('#okc').onclick = () => { Sfx.tap(); hush(); ov.remove(); celebrate(trophies.slice(1), after); };
  }

  /* ---------- stories ---------- */
  function storyShelf() {
    const books = L.stories.map(s => {
      const open = storyOpen(s), need = storyNeeds(s) - lessonsDone();
      return `<button class="bookcard ${open ? '' : 'locked'} ${storyRead(s) ? 'read' : ''}" data-s="${s.id}">${img(s.book, 'book')}<span class="scene small">${s.cover.map(p => img(p)).join('')}</span><span class="lbl">${esc(s.title)}</span>
        ${open ? (storyRead(s) ? img('1F31F', 'tick') : '<span class="newtag">New!</span>') : `<span class="need">${img('1F512', '')} ${need} ${need === 1 ? 'lesson' : 'lessons'}</span>`}</button>`;
    }).join('');
    const any = L.stories.some(storyOpen);
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span></div>
      ${gigiSays(any ? 'Pick a book, and we will read it together!' : 'Finish your first lesson to open the first book!')}
      <div class="chars">${Object.values(L.characters).map(c => `<button class="char" data-it="${esc(c.it)}">${img(c.pic)}<b>${c.name}</b><small>${esc(c.it)}</small></button>`).join('')}</div>
      <div class="books">${books}</div>`);
    document.getElementById('back').onclick = () => { Sfx.tap(); go('#'); };
    wireGigi(); helper(any ? 'Pick a book, and we will read it together!' : 'Finish your first lesson to open the first book!');
    app.querySelectorAll('.char').forEach(c => c.onclick = () => { Sfx.tap(); it(c.dataset.it); });
    app.querySelectorAll('.bookcard').forEach(b => b.onclick = () => { const s = L.stories.find(x => x.id === b.dataset.s); if (!storyOpen(s)) { shakeNo(b); helper(H.storyLocked); return; } Sfx.tap(); go('#s/' + s.id); });
  }
  let ST = null;
  function readStory(s) { ST = { s, i: -1 }; storyPage(); }
  function storyPage() {
    const s = ST.s, i = ST.i, n = s.pages.length;
    if (i === -1) {
      render(`<div class="bar"><button class="ib ghost" id="quit">${ICON.x}</button><div class="progress"><i style="width:0%"></i></div></div>
        <div class="stage"><div class="cover bg-${s.bg}"><div class="scene big">${s.cover.map(p => img(p)).join('')}</div></div><div class="word small">${esc(s.title)}</div><div class="center">${esc(s.en)}</div>${gigiSays(H.story)}<button class="next" id="next">${ICON.next}</button></div>`);
      document.getElementById('quit').onclick = () => { Sfx.tap(); go('#stories'); };
      wireGigi(); speak([250, IT(s.title), 300, EN(H.story)]);
      document.getElementById('next').onclick = () => { Sfx.flip(); ST.i = 0; storyPage(); };
      return;
    }
    if (i >= n) return storyEnd();
    const pg = s.pages[i];
    render(`<div class="bar"><button class="ib ghost" id="quit">${ICON.x}</button><div class="progress"><i style="width:${Math.round(100 * (i + 1) / n)}%"></i></div><span class="pageno">${i + 1}/${n}</span></div>
      <div class="stage story"><button class="page bg-${s.bg}" id="page"><div class="scene big">${pg.pics.map(p => img(p)).join('')}</div></button>
      <div class="word small">${esc(pg.it)}</div><div class="center en" id="gsay">${esc(pg.en)}</div>
      <div class="prompt">${i > 0 ? `<button class="ib" id="prev">${ICON.back}</button>` : ''}<button class="speaker small" id="sp">${ICON.speaker}</button><button class="turtle" id="tu">${img('1F422', '')}</button><button class="next" id="next" style="width:150px;height:72px">${ICON.next}</button></div></div>`);
    document.getElementById('quit').onclick = () => { Sfx.tap(); go('#stories'); };
    const read = () => speak([IT(pg.it), 350, EN(pg.en)]);
    document.getElementById('page').onclick = read; document.getElementById('sp').onclick = read;
    document.getElementById('tu').onclick = () => slow(pg.it);
    document.getElementById('next').onclick = () => { Sfx.flip(); ST.i++; storyPage(); };
    const pv = document.getElementById('prev'); if (pv) pv.onclick = () => { Sfx.flip(); ST.i--; storyPage(); };
    speak([350, IT(pg.it), 350, EN(pg.en)]);
  }
  function storyEnd() {
    const s = ST.s; const first = !storyRead(s);
    P.stories[s.id] = { read: (P.stories[s.id] ? P.stories[s.id].read : 0) + 1, at: Date.now() };
    let sticker = null;
    if (first) { const used = new Set(P.stickers.map(x => x.code)); const fresh = STICKERS.filter(c => !used.has(c)); sticker = pick(fresh.length ? fresh : STICKERS); P.stickers.push({ code: sticker, story: s.id, at: Date.now() }); }
    save();
    const nxt = L.stories[s.index + 1];
    render(`<div class="stage"><div class="done">${Mascot('cheer', 150)}<h1>Fine!</h1>${gigiSays(H.storyEnd, 'cheer')}${sticker ? `<div class="sticker">${img(sticker, '')}</div>` : ''}
      <div class="btnrow"><button class="ib" id="home">${ICON.home}</button><button class="ib" id="again">${ICON.again}</button><button class="ib" id="shelf">${img('1F4DA', '')}</button>${nxt && storyOpen(nxt) ? `<button class="ib go" id="go">${ICON.next}</button>` : ''}</div></div></div>`);
    Sfx.fanfare(); confetti(60);
    wireGigi();
    document.getElementById('home').onclick = () => { Sfx.tap(); go('#'); };
    document.getElementById('again').onclick = () => { Sfx.tap(); readStory(s); };
    document.getElementById('shelf').onclick = () => { Sfx.tap(); go('#stories'); };
    const g = document.getElementById('go'); if (g) g.onclick = () => { Sfx.tap(); go('#s/' + nxt.id); };
    celebrate(checkTrophies(), () => speak([400, IT('Fine!'), 250, EN(H.storyEnd)]));
  }

  function grownups() {
    const total = Object.keys(WORDS).length; const kn = Object.keys(P.words).filter(known).length; const seen = Object.keys(P.words).filter(id => WORDS[id]).length;
    const rows = L.topics.map(t => { const k = t.words.filter(w => known(w.id)).length; return `<div class="row"><span style="width:120px">${esc(t.title)}</span><span class="meter"><i style="width:${Math.round(100 * k / t.words.length)}%"></i></span><span>${k}/${t.words.length}</span></div>`; }).join('');
    render(`<div class="bar"><button class="ib" id="back">${ICON.back}</button><span class="grow"></span></div><div class="grown">
      <h1>For grown-ups</h1>
      <p>Ciao Gigi teaches Italian to 5- and 6-year-olds through pictures and voices only. Nothing needs to be read: Gigi says every instruction slowly (in full the first time an activity comes up, more briefly after that), and the words are shown only as something to look at. Each lesson takes two or three minutes and ends with a sticker. Finishing lessons opens story books with recurring friends (Bruno the bear, Dina the deer, Fiorella the fox) and Aesop's fables, read in Italian and then explained in English. Finishing a whole topic wins a trophy. There are no ads, no accounts and no internet needed after the first visit: everything, including progress, stays on this device.</p>
      <h2>Progress</h2>
      <div class="row"><span>Lessons finished</span><b>${lessonsDone()} of ${L.topics.length * 3}</b></div>
      <div class="row"><span>Words met</span><b>${seen} of ${total}</b></div>
      <div class="row"><span>Words known well</span><b>${kn}</b></div>
      <div class="row"><span>Stories read</span><b>${L.stories.filter(storyRead).length} of ${L.stories.length}</b></div>
      <div class="row"><span>Stickers</span><b>${P.stickers.length}</b></div>
      <div class="row"><span>Trophies</span><b>${P.trophies.length} of ${TROPHIES.length}</b></div>
      ${rows}
      <h2>Settings</h2>
      <div class="row"><span>Gigi's English instructions<br><small>Spoken before every step. The Italian is always spoken.</small></span><button class="toggle ${P.settings.helper ? 'on' : ''}" id="helper" aria-label="helper voice"></button></div>
      ${PHOTOS.size ? `<div class="row"><span>Real photos<br><small>Photos for animals, food and things. Off shows drawings everywhere.</small></span><button class="toggle ${P.settings.photos ? 'on' : ''}" id="photos" aria-label="photos"></button></div>` : ''}
      <div class="row"><span>Unlock everything<br><small>Otherwise topics and stories open one after another</small></span><button class="toggle ${P.settings.unlockAll ? 'on' : ''}" id="unlock" aria-label="unlock all"></button></div>
      <div class="row"><span class="danger">Start over<br><small>Erases words, stars, stickers and trophies on this device</small></span><button class="ib" id="reset" style="color:#C8102E">${ICON.x}</button></div>
      <h2>Tips</h2>
      <p>Add the app to the Home Screen (Share → Add to Home Screen) so it opens full screen and works offline. Turn the sound up: the voices are the lesson. Sit together for the “Say it” steps and the stories, and repeat the words out loud. A tap on Gigi's speech bubble repeats the instruction.</p>
      <h2>Credits</h2>
      <p>Words, sentences and story retellings written for young beginners. Drawings: <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a> (CC BY-SA 4.0). Voices: Microsoft neural voices (Isabella for Italian, Ava for English). Gigi was drawn for this app. Build ${APP_BUILD}. The big-kids app is <a href="../sermo/">Sermo</a>.</p></div>`);
    document.getElementById('back').onclick = () => go('#');
    document.getElementById('helper').onclick = e => { P.settings.helper = !P.settings.helper; save(); e.target.classList.toggle('on', P.settings.helper); };
    if (PHOTOS.size) document.getElementById('photos').onclick = e => { P.settings.photos = !P.settings.photos; save(); e.target.classList.toggle('on', P.settings.photos); };
    document.getElementById('unlock').onclick = e => { P.settings.unlockAll = !P.settings.unlockAll; save(); e.target.classList.toggle('on', P.settings.unlockAll); };
    document.getElementById('reset').onclick = () => { if (confirm('Erase all progress on this device?') && confirm('Really start over? Stickers and trophies will be gone too.')) { localStorage.removeItem(KEY); load(); grownups(); } };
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
        if (i === 2 || (i === W.length - 1 && W.length < 4)) S.push({ type: 'say', text: W[Math.min(1, W.length - 1)].it, pics: [W[Math.min(1, W.length - 1)].pic], w: W[Math.min(1, W.length - 1)] });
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
    const due = dueWords(t).slice(0, 2);
    due.forEach((w, i) => { const at = Math.min(S.length - 2, 3 + i * 4); S.splice(at, 0, find(TOPIC_OF[w], w)); });
    return S;
  }

  /* ---------- lesson play ----------
     Every step runs the same way: the pictures appear, Gigi gives the instruction, then says the Italian.
     The pictures can be tapped from the first moment and after any mistake. */
  let S = null;
  const $ = id => document.getElementById(id);
  function startLesson(t, n) {
    S = { t, n, steps: buildSteps(t, n), i: 0, slips: 0, met: {} };
    const clips = [EN(H.wrong), EN(H.wrong2)].concat(L.praise.map(IT));
    S.steps.forEach(st => { clips.push(EN(CUE[st.type][0]), EN(CUE[st.type][1])); if (st.w) clips.push(IT(st.w.it)); if (st.s) clips.push(IT(st.s.it)); if (st.text) clips.push(IT(st.text), ['it-slow', st.text]); (st.words || []).forEach(w => clips.push(IT(w.it))); });
    Voice.preload(clips);
    renderStep();
  }
  function lessonBar() {
    const pct = Math.round(100 * S.i / S.steps.length);
    return `<div class="bar"><button class="ib ghost" id="quit">${ICON.x}</button><div class="progress"><i style="width:${pct}%"></i></div></div>`;
  }
  function next() { S.i++; if (S.i >= S.steps.length) finish(); else renderStep(); }
  function renderStep() {
    const st = S.steps[S.i]; const cue = CUE[st.type][S.met[st.type] ? 1 : 0]; S.met[st.type] = true;
    render(lessonBar() + gigiSays(cue) + '<div class="stage" id="stage"></div>');
    const mine = screen; S.live = () => screen === mine;
    S.tries = 0; S.solved = false; S.nudges = 0; S.prompt = null;
    $('quit').onclick = () => { Sfx.tap(); go('#t/' + S.t.id); };
    const ex = { meet, find: findEx, count: countEx, hear, scene: sceneEx, say: sayEx, match: matchEx, bubbles: bubblesEx }[st.type](st, $('stage'));
    S.prompt = ex.prompt; S.answer = !!ex.answer;
    const whole = [EN(cue), 300].concat(ex.say);
    $('gsay').onclick = () => { if (S.solved) return; speak(whole).then(waitForAnswer); };
    speak([450].concat(whole)).then(ok => { if (ex.heard) ex.heard(); waitForAnswer(ok); });
  }
  /* If nothing is tapped for a while, say the Italian again (twice at most). */
  function waitForAnswer(ok) {
    clearTimeout(nudgeT); if (!ok || !S.answer || S.solved || S.nudges >= 2) return;
    const live = S.live;
    nudgeT = setTimeout(() => { if (!live() || S.solved) return; S.nudges++; speak(S.prompt).then(waitForAnswer); }, 7000);
  }
  /* A wrong tap: a soft sound, a wobble, and the question again. Everything else stays tappable. */
  function slip(el) {
    if (S.solved) return;
    if (!S.tries) S.slips++; S.tries++;
    Sfx.bad(); el.classList.add('wrong'); el.disabled = true;
    if (S.tries >= 2) { const r = document.querySelector('#stage [data-right="1"]'); if (r) r.classList.add('hint'); }
    speak([450, EN(S.tries >= 2 ? H.wrong2 : H.wrong), 200].concat(S.prompt)).then(waitForAnswer);
  }
  /* The right answer, whenever it is tapped: cheer, say it once more, praise, move on. */
  async function solve(w, el, parts) {
    if (S.solved) return; S.solved = true; const live = S.live;
    hush(); Sfx.good(); confetti(30); if (el) el.classList.add('right'); $('stage').classList.add('solved');
    if (w) mark(w.id, S.tries === 0);
    await speak([550].concat(parts || [], [200, IT(pick(L.praise))]));
    await wait(300); if (live()) next();
  }
  const speakerBtn = (id, small) => `<button class="speaker ${small ? 'small' : ''}" id="${id}" aria-label="hear it">${ICON.speaker}</button>`;
  const turtleBtn = id => `<button class="turtle" id="${id}" aria-label="slowly">${img('1F422', '')}</button>`;
  const nextBtn = () => `<button class="next hidden" id="next" aria-label="next">${ICON.next}</button>`;
  /* The arrow appears once the Italian has been heard (or the picture tapped), never before. */
  function armNext() { const b = $('next'); b.onclick = () => { Sfx.tap(); next(); }; return () => b.classList.remove('hidden'); }

  function meet(st, el) {
    const w = st.w;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}${turtleBtn('tu')}</div><button class="bigcard" id="card">${wpic(w)}</button><div class="word">${esc(w.it)}</div>${nextBtn()}`;
    const show = armNext();
    $('card').onclick = $('sp').onclick = () => { show(); it(w.it); };
    $('tu').onclick = () => { show(); slow(w.it); };
    wp(w.id).seen++; save();
    return { say: [IT(w.it), show, 900, IT(w.it)], heard: show };
  }
  function findEx(st, el) {
    const w = st.w;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}</div><div class="choices three">${st.choices.map(c => `<button class="choice" data-id="${c.id}" ${c.id === w.id ? 'data-right="1"' : ''}>${wpic(c)}</button>`).join('')}</div>`;
    $('sp').onclick = () => speak([IT(w.it)]).then(waitForAnswer);
    el.querySelectorAll('.choice').forEach(c => c.onclick = () => c.dataset.id === w.id ? solve(w, c, [IT(w.it)]) : slip(c));
    return { say: [IT(w.it)], prompt: [IT(w.it)], answer: true };
  }
  function countEx(st, el) {
    const w = st.w;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp', true)}<div class="word small">Quanti?</div></div><div class="countbox">${Array.from({ length: w.count }, () => img(st.pic)).join('')}</div>
      <div class="choices three">${st.choices.map(c => `<button class="choice" data-id="${c.id}" ${c.id === w.id ? 'data-right="1"' : ''}><span class="digit">${c.count}</span></button>`).join('')}</div>`;
    $('sp').onclick = () => speak([IT('Quanti?')]).then(waitForAnswer);
    el.querySelectorAll('.choice').forEach(c => c.onclick = () => c.dataset.id === w.id ? solve(w, c, [IT(w.it)]) : slip(c));
    return { say: [IT('Quanti?')], prompt: [IT('Quanti?')], answer: true };
  }
  const sceneHtml = (s, big) => `<div class="scene ${big ? 'big' : ''}">${s.pics.map(p => img(p)).join('')}</div>`;
  function hear(st, el) {
    const s = st.s;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}${turtleBtn('tu')}</div><button class="bigcard" id="card" style="aspect-ratio:auto;padding:22px;width:min(88vw,420px)">${sceneHtml(s, true)}</button><div class="word small">${esc(s.it)}</div>${nextBtn()}`;
    const show = armNext();
    $('card').onclick = $('sp').onclick = () => { show(); it(s.it); };
    $('tu').onclick = () => { show(); slow(s.it); };
    return { say: [IT(s.it), show], heard: show };
  }
  function sceneEx(st, el) {
    const s = st.s;
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}</div><div class="choices" style="grid-template-columns:1fr">${st.choices.map((c, i) => `<button class="choice scene" data-i="${i}" ${c === s ? 'data-right="1"' : ''}>${sceneHtml(c)}</button>`).join('')}</div>`;
    $('sp').onclick = () => speak([IT(s.it)]).then(waitForAnswer);
    el.querySelectorAll('.choice').forEach(c => c.onclick = () => st.choices[+c.dataset.i] === s ? solve(null, c) : slip(c));
    return { say: [IT(s.it)], prompt: [IT(s.it)], answer: true };
  }
  function sayEx(st, el) {
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}${turtleBtn('tu')}</div>${st.w ? `<button class="bigcard" id="card">${wpic(st.w)}</button>` : `<button class="bigcard" id="card" style="aspect-ratio:auto;padding:22px;width:min(88vw,420px)">${sceneHtml({ pics: st.pics }, true)}</button>`}
      <div class="word ${st.sentence ? 'small' : ''}">${esc(st.text)}</div><button class="okbtn" id="ok">${img('1F44D', '')} Fatto!</button>`;
    $('card').onclick = $('sp').onclick = () => it(st.text); $('tu').onclick = () => slow(st.text);
    $('ok').onclick = () => solve(null, null);
    return { say: [IT(st.text), 1100, ['it-slow', st.text]] };
  }
  function matchEx(st, el) {
    const cards = shuffle(st.words.concat(st.words));
    el.innerHTML = `<div class="prompt"><div class="word small">Trova le coppie!</div></div><div class="memory">${cards.map((w, i) => `<button class="mcard" data-i="${i}" data-id="${w.id}"><span class="f back">${img('2753', '')}</span><span class="f front">${wpic(w, '')}</span></button>`).join('')}</div>`;
    let open = []; let done = 0; const live = S.live;
    el.querySelectorAll('.mcard').forEach(c => c.onclick = () => {
      if (open.length >= 2 || c.classList.contains('open') || c.classList.contains('done')) return;
      c.classList.add('open'); Sfx.flip(); it(WORDS[c.dataset.id].it); open.push(c);
      if (open.length < 2) return;
      const [a, b] = open; const pair = a.dataset.id === b.dataset.id;
      setTimeout(() => {
        open = []; if (!live()) return;
        a.classList.remove('open'); b.classList.remove('open');
        if (!pair) return;
        a.classList.add('done'); b.classList.add('done'); mark(a.dataset.id, true); done++;
        if (done === st.words.length) solve(null, null); else Sfx.good();
      }, pair ? 950 : 1100);
    });
    return { say: [IT('Trova le coppie!')] };
  }
  function bubblesEx(st, el) {
    const w = st.w; const pos = [[6, 4], [52, 12], [10, 52], [56, 56]];
    el.innerHTML = `<div class="prompt">${speakerBtn('sp')}</div><div class="sky">${st.choices.map((c, i) => `<button class="bub" data-id="${c.id}" ${c.id === w.id ? 'data-right="1"' : ''} style="left:${pos[i][0]}%;top:${pos[i][1]}%;animation-delay:${-i * 0.7}s">${wpic(c, '')}</button>`).join('')}</div>`;
    $('sp').onclick = () => speak([IT(w.it)]).then(waitForAnswer);
    el.querySelectorAll('.bub').forEach(b => b.onclick = () => { if (b.dataset.id !== w.id) return slip(b); if (S.solved) return; Sfx.pop(); b.classList.add('pop'); solve(w, null, [IT(w.it)]); });
    return { say: [IT(w.it)], prompt: [IT(w.it)], answer: true };
  }

  function finish() {
    const t = S.t, n = S.n; const st = S.slips === 0 ? 3 : S.slips <= 2 ? 2 : 1;
    const k = lkey(t, n); const prev = P.lessons[k];
    const storiesBefore = L.stories.filter(storyOpen).length;
    P.lessons[k] = { stars: Math.max(st, prev ? prev.stars : 0), at: Date.now() };
    const used = new Set(P.stickers.map(s => s.code)); const fresh = STICKERS.filter(c => !used.has(c));
    const code = pick(fresh.length ? fresh : STICKERS); P.stickers.push({ code, lesson: k, at: Date.now() }); save();
    const newBook = L.stories.filter(storyOpen).length > storiesBefore ? L.stories.filter(storyOpen).pop() : null;
    const nextOpen = n < 3 ? lessonOpen(t, n + 1) : (L.topics[t.index + 1] && topicOpen(L.topics[t.index + 1]));
    const nextHash = n < 3 ? `#l/${t.id}/${n + 1}` : (L.topics[t.index + 1] ? '#t/' + L.topics[t.index + 1].id : '#');
    render(`<div class="stage"><div class="done">${Mascot('cheer', 150)}<h1>Bravissimo!</h1><div class="starrow">${[1, 2, 3].map(i => img('1F31F', i <= st ? 'on' : '')).join('')}</div>
      <div class="sticker">${img(code, '')}</div>
      ${newBook ? `<button class="newbook" id="newbook">${img(newBook.book, 'book')}<span class="scene small">${newBook.cover.map(p => img(p)).join('')}</span><span class="lbl">${esc(newBook.title)}</span></button>` : ''}
      <div class="btnrow"><button class="ib" id="home">${ICON.home}</button><button class="ib" id="again">${ICON.again}</button>${nextOpen ? `<button class="ib go" id="go">${ICON.next}</button>` : ''}</div></div></div>`);
    Sfx.fanfare(); confetti(80);
    $('home').onclick = () => { Sfx.tap(); go('#'); };
    $('again').onclick = () => { Sfx.tap(); startLesson(t, n); };
    const g = $('go'); if (g) g.onclick = () => { Sfx.tap(); go(nextHash); };
    const nb = $('newbook'); if (nb) nb.onclick = () => { Sfx.tap(); go('#s/' + newBook.id); };
    document.querySelector('.sticker').onclick = () => { Sfx.pop(); confetti(30); };
    celebrate(checkTrophies(), () => speak([500, IT('Bravissimo!'), 250, EN(H.done)].concat(newBook ? [300, EN(H.newStory)] : [])));
  }

  /* ---------- routing ---------- */
  function route() {
    document.querySelectorAll('.overlay').forEach(o => o.remove());
    const h = location.hash.replace(/^#\/?/, '');
    if (!P.settings.intro) return intro();
    const [a, b, c] = h.split('/');
    if (a === 't' && L.topics.find(t => t.id === b)) return topic(L.topics.find(t => t.id === b));
    if (a === 'l') { const t = L.topics.find(x => x.id === b); const n = +c; if (t && n >= 1 && n <= 3 && lessonOpen(t, n)) return startLesson(t, n); return go('#'); }
    if (a === 's') { const s = L.stories.find(x => x.id === b); if (s && storyOpen(s)) return readStory(s); return go('#stories'); }
    if (a === 'stories') return storyShelf();
    if (a === 'stickers') return stickerBook();
    if (a === 'trophies') return trophyRoom();
    if (a === 'grownups') return grownups();
    home();
  }
  load();
  window.addEventListener('hashchange', route);
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, true));          // every touch: the phone may have put the sound to sleep
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  route();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  window.KidsApp = { P, build: APP_BUILD, buildSteps, L, H, CUE, TROPHIES };
})();
