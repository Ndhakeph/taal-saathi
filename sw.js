// Taal Saathi offline cache. Bump VERSION when files change.
const VERSION = 'taal-saathi-v2-2';
const FILES = ["./", "manifest.webmanifest", "samples/samples.json", "samples/dha-1.mp3", "samples/dha-2.mp3", "samples/dha-3.mp3", "samples/dha-4.mp3", "samples/dhi-1.mp3", "samples/dhi-2.mp3", "samples/dhin-1.mp3", "samples/dhin-2.mp3", "samples/dhin-3.mp3", "samples/dhin-4.mp3", "samples/dhin-5.mp3", "samples/dhun-1.mp3", "samples/dhun-2.mp3", "samples/dhun-3.mp3", "samples/ga-1.mp3", "samples/ga-2.mp3", "samples/ga-3.mp3", "samples/ga-4.mp3", "samples/ge-1.mp3", "samples/ge-2.mp3", "samples/ge-3.mp3", "samples/ge-4.mp3", "samples/ke-1.mp3", "samples/ke-2.mp3", "samples/ke-3.mp3", "samples/ke-4.mp3", "samples/na-1.mp3", "samples/na-2.mp3", "samples/ta-1.mp3", "samples/ti-1.mp3", "samples/ti-2.mp3", "samples/ti-3.mp3", "samples/tin-1.mp3", "samples/tin-2.mp3", "samples/tun-1.mp3", "samples/tun-2.mp3", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== VERSION).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      if (response.ok && !response.redirected) caches.open(VERSION).then(cache => cache.put('./', copy));
      return response;
    }).catch(() => caches.match('./')));
    return;
  }
  event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
});
