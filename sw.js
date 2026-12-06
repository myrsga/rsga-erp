const CACHE = 'rsga-erp-20261206';
const APP_URL = '/';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try { const response = await fetch(APP_URL, { cache: 'reload' }); if (response.ok) await cache.put(APP_URL, response); } catch (e) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('rsga-erp-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    try { const response = await fetch(event.request, { cache: 'no-store' }); if (response && response.ok) { const cache = await caches.open(CACHE); await cache.put(APP_URL, response.clone()); } return response; }
    catch (error) { const cached = await caches.match(APP_URL); if (cached) return cached; throw error; }
  })());
});
