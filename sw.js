// Save the app files on first visit
self.addEventListener('install', e => {
  e.waitUntil(caches.open('canteen-v1')
    .then(c => c.addAll(['./', 'index.html', 'manifest.json', 'icon.png'])));
});

// Use the network; if offline, use the saved copy
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
