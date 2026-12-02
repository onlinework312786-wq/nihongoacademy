/**
 * NIHONGO ACADEMY - Service Worker (PWA Offline-First Engine)
 * Developed & Designed By NIHONGO ACADEMY
 * Strategy: Precache full app & data + Network-First with ignoreSearch Cache Fallback
 */

const CACHE_NAME = 'mna-cache-v5.0.9-offline';

const CORE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './manifest.json',
  './js/firebase_config.js',
  './js/auth.js',
  './js/gamification.js',
  './js/app.js',
  './js/home.js',
  './js/vocab.js',
  './js/quiz.js',
  './js/mocktest.js',
  './js/leaderboard.js',
  './js/feedback.js',
  './js/analytics.js',
  './js/theme.js',
  './js/search.js',
  './js/ssw_test.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon.svg'
];

const DATA_ASSETS = [
  './js/grammar_data.js',
  './js/jft_mock_data.js',
  './js/ssw_data.js',
  './js/data.js',
  './js/vocab_data.js'
];

// Install Event - Pre-cache core shell & trigger data cache for offline support
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        await cache.addAll(CORE_ASSETS);
      } catch (err) {
        console.warn('Some core assets could not be cached immediately:', err);
      }
      // Cache heavy dataset files individually so one slow fetch doesn't block SW install
      await Promise.allSettled(DATA_ASSETS.map((asset) => cache.add(asset)));
    })
  );
});

// Activate Event - Clean all old caches immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('Deleting outdated Service Worker cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Network-First with full ignoreSearch offline cache fallback
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (!url.protocol.startsWith('http')) return;

  const isDriveImage = url.hostname === 'lh3.googleusercontent.com' ||
    (url.hostname === 'drive.google.com' && url.pathname.includes('/thumbnail'));

  // Let browser handle Firebase, Google TTS & other third-party requests directly
  if (url.origin !== self.location.origin && !isDriveImage) {
    return;
  }

  if (url.pathname.includes('/assets/') || isDriveImage) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(event.request, { referrerPolicy: 'no-referrer' }).then((networkResponse) => {
          if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === 'navigate' ||
              (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html'))) {
            return caches.match('./index.html', { ignoreSearch: true });
          }
        });
      })
  );
});
