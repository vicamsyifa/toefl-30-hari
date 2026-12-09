// Service worker: aplikasi tetap bisa dibuka tanpa internet.
// Strategi: ambil versi terbaru dari jaringan dulu, kalau offline pakai salinan tersimpan.
const CACHE = 'toefl30-v7';
const FILES = ['./', './index.html', './css/app.css?v=7', './js/firebase-config.js?v=7', './js/app.js?v=7', './manifest.webmanifest',
  './data/roadmap.js', './data/vocab.js', './data/structure.js', './data/listening.js', './data/reading.js', './data/videos.js', './data/fondasi-a.js', './data/fondasi-b.js', './data/fondasi-c.js', './data/fondasi-d.js', './data/longman.js', './data/materi-s1.js', './data/materi-s2.js', './data/materi-w.js', './data/materi-l.js', './data/materi-r.js',
  './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const ok = url.origin === location.origin || /^(fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com)$/.test(url.hostname);
  if (!ok) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: url.origin !== location.origin }).then(r => r || caches.match('./index.html'))));
});
