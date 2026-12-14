const CACHE_NAME = 'aurora-detective-case-001-v1';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/museum-map.jpeg',
  './assets/hall.jpeg',
  './assets/shop.jpeg',
  './assets/camera-1833.jpeg',
  './assets/camera-1835.jpeg',
  './assets/camera-1837.jpeg',
  './assets/camera-1839.jpeg',
  './assets/camera-blind-zone.jpeg',
  './assets/model-cutaway.jpeg',
  './assets/dana.jpeg',
  './assets/ron.jpeg',
  './assets/noa.jpeg',
  './assets/eitan.jpeg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
