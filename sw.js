/**
 * NIHONGO ACADEMY - Service Worker (PWA Engine)
 * Developed & Designed By NIHONGO ACADEMY
 * Strategy: Network-First with Offline Cache Fallback
 */

const CACHE_NAME = 'mna-cache-v5.0.6-live';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './manifest.json',
  './js/gamification.js',
  './js/app.js',
  './js/home.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon.svg'
];

// Install Event - Pre-cache core shell & immediately take over
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn('Some non-critical assets could not be cached immediately:', err);
      });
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

// Fetch Event - Network-First Strategy: Always fetch latest from server; fallback to cache if offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (!url.protocol.startsWith('http')) return;

  // Cache-First strategy for Google Drive Kanji images & local media assets for instant 0ms load
  const isDriveImage = url.hostname === 'lh3.googleusercontent.com' ||
    (url.hostname === 'drive.google.com' && url.pathname.includes('/thumbnail'));

  // Let browser handle all other third-party requests (e.g. Google TTS audio) directly with no-referrer
  if (url.origin !== self.location.origin && !isDriveImage) {
    return;
  }

  if (url.pathname.includes('/assets/') || isDriveImage) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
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
        // If valid response, update cache in background
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // Fallback to cache when offline
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html')) {
            return caches.match('./index.html');
          }
        });
      })
  );
});
