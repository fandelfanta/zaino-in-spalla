// Il gioco si e' trasferito: toglie la copia salvata, cosi' si vede sempre la pagina con il nuovo indirizzo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('zaino-in-spalla')).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
