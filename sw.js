const CACHE_NAME = 'wedo-catalog-v20261219c-wedo-122';
const ASSETS = [
  './',
  './index.html',
  './legal.html',
  './vendor/friendly-arcade/tokens.css',
  './app.css',
  './app.js',
  './wedy-bot.js',
  './data_localized.js',
  './store.js',
  './translations.js',
  './roulette.js',
  './snow.js',
  './manifest.json',
  './favicon.svg',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png',
  './icons/wedy-wave.webp',
  './icons/wedy-builder.webp',
  './icons/wedy-celebrate.webp',
  './icons/wedy-thinking.webp',
  './icons/wedy-roulette.webp'
];

// Install Event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Service Worker] Caching App Shell');
      return cache.addAll(ASSETS);
    })
  );
});

// Activate Event
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim()) // Take control immediately
  );
});

// Fetch Event - Stale-While-Revalidate with offline safety
self.addEventListener('fetch', event => {
  // Skip external Google Drive links and other non-local requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }
  if (/(^|\/lego-catalog)(\/(en|ru|pl|ko))?\/(m|c)\//.test(new URL(event.request.url).pathname)) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(cache => {
      return cache.match(event.request).then(response => {
        const fetchPromise = fetch(event.request).then(networkResponse => {
          if (networkResponse && networkResponse.status === 200 && (networkResponse.type === 'basic' || networkResponse.type === 'cors')) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => {
          // Offline fallback: return cached response if available
          return response;
        });
        return response || fetchPromise;
      });
    })
  );
});

// Handle messages (e.g., skip waiting)
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
