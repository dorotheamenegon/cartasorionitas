const CACHE_NAME = 'dom-orione-pwa-v85';
const APP_BASE = new URL('./', self.registration.scope);
const INDEX_URL = new URL('index.html', APP_BASE).href;
const ROOT_URL = APP_BASE.href;
const MANIFEST_URL = new URL('manifest.webmanifest', APP_BASE).href;
const OFFLINE_URL = new URL('offline.html', APP_BASE).href;

// Use the PNG icons already present in the repository root.
const CORE_URLS = [
  INDEX_URL,
  MANIFEST_URL,
  OFFLINE_URL,
  new URL('icon-192.png', APP_BASE).href,
  new URL('icon-512.png', APP_BASE).href
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const url of CORE_URLS) {
      const response = await fetch(url, { cache: 'reload' });
      if (!response || !response.ok) {
        throw new Error('Essential resource unavailable: ' + url);
      }
      await cache.put(url, response.clone());
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('dom-orione-pwa-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const rootPath = new URL(ROOT_URL).pathname;
  const indexPath = new URL(INDEX_URL).pathname;
  const isAppNavigation = request.mode === 'navigate' &&
    (url.pathname === rootPath || url.pathname === indexPath);

  if (isAppNavigation) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(INDEX_URL, response.clone());
          if (url.pathname === rootPath) {
            await cache.put(ROOT_URL, response.clone());
          }
        }
        return response;
      } catch (_) {
        const cached = await caches.match(INDEX_URL) ||
          await caches.match(ROOT_URL) ||
          await caches.match(OFFLINE_URL);
        return cached || new Response('Biblioteca indisponivel sem conexao.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return new Response('Recurso indisponivel sem conexao.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
