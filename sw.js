// Prima prova la rete (cosÃ¬ gli aggiornamenti arrivano), senza rete usa la copia salvata.
// Le chiamate a Supabase (altro dominio) non passano di qui: le classifiche sono sempre fresche.
const CACHE = 'zaino-in-spalla-v31';
const FILES = ['./', './index.html', './sfide.js', './mondo.js', './fisica.js', './rilievo.jpg', './fisica_eu.js', './rilievo_eu.jpg', './fisica_mo.js', './inglese.js', './storia.js', './storia_mappa.js', './italiano.js', './scienze.js', './rilievo_mo.jpg', './manifest.webmanifest', './icona-6materie-192.png', './icona-6materie-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
