self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('pvq-v3').then(cache => cache.addAll([
      './','./index.html','./manifest.webmanifest','./data.json'
    ]))
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});