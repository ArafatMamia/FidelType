/* FidelType service worker. */
const CACHE = 'fideltypes-v5';
const SHELL = [
  '/',
  '/index.html',
  '/index.html',
  '/manifest.json',
  '/ui-lang.js',
  '/lang-gate.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL).catch(function () { /* ignore missing */ });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never cache the service worker or the install script.
  if (url.pathname === '/sw.js' || url.pathname === '/pwa.js' || url.pathname === '/manifest.json') return;

  // Network first for HTML pages, cache first for other assets.
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1) {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (r) { return r || caches.match('/index.html'); });
      })
    );
    return;
  }

  // Show the cached file at once, then fetch a new copy for the next visit.
  event.respondWith(
    caches.match(req).then(function (cached) {
      var fresh = fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
      if (cached) {
        fresh.catch(function () { /* offline */ });
        return cached;
      }
      return fresh.catch(function () { return cached; });
    })
  );
});