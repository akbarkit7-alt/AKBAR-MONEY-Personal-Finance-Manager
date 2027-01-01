const CACHE_VERSION = 'akbar-money-shell-v1.5.0';
const CORE_ASSETS = ['./', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './plus-jakarta-sans-latin-400-normal.woff2', './plus-jakarta-sans-latin-500-normal.woff2', './plus-jakarta-sans-latin-600-normal.woff2', './plus-jakarta-sans-latin-700-normal.woff2', './plus-jakarta-sans-latin-800-normal.woff2'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(CORE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('akbar-money-shell-') && key !== CACHE_VERSION).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Buka halaman: selalu pakai './' (hindari pengalihan /index.html di Cloudflare)
  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      try {
        const response = await fetch('./', { cache: 'no-cache' });
        if (response.ok) { await cache.put('./', response.clone()); return response; }
      } catch (_) {}
      return cache.match('./');
    })());
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) cache.put(request, response.clone());
        return response;
      } catch (error) {
        throw error;
      }
    })());
  }
});
