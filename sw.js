/* TIMBUSA — Service Worker PWA (Network-First + Bypass GAS API) */
var CACHE_NAME = 'timbusa-pwa-v1.3';
var STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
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
  // Jangan pernah cache panggilan ke Google Apps Script / domain luar
  if (url.origin !== self.location.origin || url.hostname.indexOf('google') >= 0) {
    return;
  }

  // Network-First: selalu ambil versi terbaru dari GitHub Pages; gunakan cache hanya bila offline
  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type === 'basic') {
        var salin = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(req, salin);
        });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || caches.match('./index.html');
      });
    })
  );
});
