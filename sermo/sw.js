const VERSION = 'sermo-2026-12-19.2';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'fonts.css', 'engine/srs.js', 'engine/md.js', 'engine/check.js', 'engine/store.js', 'engine/audio.js', 'engine/course.js', 'engine/gen.js', 'courses/index.js', 'manifest.webmanifest', 'icon.svg', 'logo.svg', 'grain.png', 'wash.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL).catch(() => { })).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'sermo-audio' && k !== 'sermo-static').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const p = url.pathname;
  if (p.includes('/audio/') && p.endsWith('.mp3')) {
    e.respondWith(caches.open('sermo-audio').then(async c => { const hit = await c.match(e.request); if (hit) return hit; const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }));
  } else if (p.includes('/fonts/') || p.includes('/courses/') || p.includes('/scripts/') || p.includes('/listen/') || p.endsWith('index.json')) {
    // stale-while-revalidate for content
    e.respondWith(caches.open('sermo-static').then(async c => { const hit = await c.match(e.request); const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit); return hit || net; }));
  } else {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) caches.open(VERSION).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request).then(h => h || caches.match('index.html'))));
  }
});
