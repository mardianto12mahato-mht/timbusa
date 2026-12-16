/* TIMBUSA — Service Worker PWA Turbo (Stale-While-Revalidate + Bypass GAS API) */
var CACHE_NAME = 'timbusa-pwa-v1.4';
var STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './css/style.css?v=20261216-1',
  './js/config.js?v=20261216-1',
  './js/printer-58mm.js?v=20261216-1',
  './js/app.js?v=20261216-1'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  // Jangan pernah cache panggilan ke Google Apps Script
  if (url.hostname.indexOf('script.google.com') >= 0 || url.hostname.indexOf('script.googleusercontent.com') >= 0) {
    return;
  }

  // Untuk file statis aplikasi (same-origin): Stale-While-Revalidate agar buka APK instan <50ms
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.match(req).then(function (cached) {
          var net = fetch(req).then(function (res) {
            if (res && res.status === 200 && res.type === 'basic') {
              cache.put(req, res.clone());
            }
            return res;
          }).catch(function () { return cached; });
          return cached || net;
        });
      })
    );
  }
});
