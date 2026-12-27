const CACHE_NAME = '__CACHE_NAME__';

// Tiny core app shell (HTML + hashed Vite JS/CSS + fonts) — installs in <1s on iOS Safari
const APP_SHELL_URLS = __APP_SHELL_URLS__;

// Medicine & branded photos cached gently in small batches after activation (won't time out iOS SW install)
const MEDIA_URLS = __MEDIA_URLS__;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          APP_SHELL_URLS.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

async function warmMediaCacheInBatches() {
  try {
    const cache = await caches.open(CACHE_NAME);
    const BATCH_SIZE = 6;
    for (let i = 0; i < MEDIA_URLS.length; i += BATCH_SIZE) {
      const batch = MEDIA_URLS.slice(i, i + BATCH_SIZE);
      await Promise.allSettled(
        batch.map(async (url) => {
          const existing = await cache.match(url);
          if (!existing) {
            await cache.add(url);
          }
        })
      );
    }
  } catch {
    // Ignore background warm-cache errors when offline
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
      .then(() => {
        // Kick off gentle background media caching without blocking activation
        warmMediaCacheInBatches();
      })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests (opening the iOS Home Screen app or refreshing):
  // Always fall back to cached index.html so iOS never shows "not connected to the Internet"
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches
        .match('./index.html', { ignoreSearch: true })
        .then((cachedIndex) => {
          const networkFetch = fetch(event.request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.status === 200) {
                const clone = networkResponse.clone();
                caches.open(CACHE_NAME).then((cache) => {
                  cache.put('./index.html', clone);
                });
              }
              return networkResponse;
            })
            .catch(() => cachedIndex || caches.match('./', { ignoreSearch: true }));

          return cachedIndex || networkFetch;
        })
    );
    return;
  }

  // Static assets (JS, CSS, fonts, images): cache-first with background refresh
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      const networkFetch = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || networkFetch;
    })
  );
});
