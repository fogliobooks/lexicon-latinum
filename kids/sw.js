/* Ciao Gigi service worker: app shell precached, pictures and voices cached as they are used. */
const VERSION = 'gigi-2026-12-25.1';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'mascot.js', 'voice.js', 'sfx.js', 'content/kids.js', 'content/it.js', 'content/photos.js', 'audio/manifest.json', 'manifest.webmanifest', 'icon.svg', 'fonts/Nunito-400-800-latin.woff2', 'fonts/Nunito-400-800-latin-ext.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k.startsWith('gigi-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const asset = /\/(img|audio|fonts|photo)\//.test(u.pathname);
  if (asset) { e.respondWith(caches.open(VERSION).then(async c => { const hit = await c.match(e.request); if (hit) return hit; const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; })); return; }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) caches.open(VERSION).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request).then(h => h || caches.match('./'))));
});
