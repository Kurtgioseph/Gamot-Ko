const CACHE_NAME = 'gamot-ko-offline-v9';

// Core files + all 75 local medicine photos pre-cached for 100% offline use
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './medicines/paracetamol-500.jpg',
  './medicines/paracetamol-syrup.jpg',
  './medicines/ibuprofen-200.jpg',
  './medicines/alaxan-combo.jpg',
  './medicines/mefenamic-500.jpg',
  './medicines/naproxen-550.jpg',
  './medicines/aspirin-80.jpg',
  './medicines/ambroxol-30.jpg',
  './medicines/neozep-combo.jpg',
  './medicines/dextromethorphan-combo.jpg',
  './medicines/guaifenesin-syrup.jpg',
  './medicines/saline-nasal.jpg',
  './medicines/cetirizine-10.jpg',
  './medicines/loratadine-10.jpg',
  './medicines/diphenhydramine-25.jpg',
  './medicines/montelukast-10.jpg',
  './medicines/loperamide-2.jpg',
  './medicines/kremil-s.jpg',
  './medicines/ors-hydrite.jpg',
  './medicines/omeprazole-20.jpg',
  './medicines/amlodipine-5.jpg',
  './medicines/losartan-50.jpg',
  './medicines/atorvastatin-20.jpg',
  './medicines/salbutamol-inhaler.jpg',
  './medicines/amoxicillin-500.jpg',
  './medicines/co-amoxiclav-625.jpg',
  './medicines/azithromycin-500.jpg',
  './medicines/cefalexin-500.jpg',
  './medicines/povidone-iodine.jpg',
  './medicines/mupirocin-ointment.jpg',
  './medicines/hydrocortisone-cream.jpg',
  './medicines/ketoconazole-cream.jpg',
  './medicines/eyedrops-mo.jpg',
  './medicines/vitamin-c-500.jpg',
  './medicines/vitamin-b-complex.jpg',
  './medicines/levocetirizine-5.jpg',
  './medicines/fexofenadine-120.jpg',
  './medicines/desloratadine-5.jpg',
  './medicines/bilastine-20.jpg',
  './medicines/chlorphenamine-4.jpg',
  './medicines/hydroxyzine-25.jpg',
  './medicines/cetirizine-syrup.jpg',
  './medicines/fluticasone-nasal.jpg',
  './medicines/mometasone-nasal.jpg',
  './medicines/olopatadine-eyedrops.jpg',
  './medicines/telmisartan-40.jpg',
  './medicines/irbesartan-150.jpg',
  './medicines/olmesartan-20.jpg',
  './medicines/valsartan-80.jpg',
  './medicines/metoprolol-50.jpg',
  './medicines/bisoprolol-5.jpg',
  './medicines/captopril-25.jpg',
  './medicines/enalapril-10.jpg',
  './medicines/nifedipine-30.jpg',
  './medicines/losartan-hctz.jpg',
  './medicines/salbutamol-nebule.jpg',
  './medicines/ipratropium-salbutamol-nebule.jpg',
  './medicines/budesonide-formoterol.jpg',
  './medicines/fluticasone-salmeterol.jpg',
  './medicines/budesonide-nebule.jpg',
  './medicines/salbutamol-tablet.jpg',
  './medicines/doxofylline-400.jpg',
  './medicines/prednisone-20.jpg',
  './medicines/clotrimazole-cream.jpg',
  './medicines/terbinafine-cream.jpg',
  './medicines/fusidic-acid-cream.jpg',
  './medicines/silver-sulfadiazine.jpg',
  './medicines/calamine-lotion.jpg',
  './medicines/zinc-oxide-ointment.jpg',
  './medicines/betamethasone-cream.jpg',
  './medicines/clobetasol-cream.jpg',
  './medicines/mometasone-cream.jpg',
  './medicines/petroleum-jelly.jpg',
  './medicines/hydrogen-peroxide.jpg',
  './medicines/salicylic-acid-solution.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(PRECACHE_URLS.map((url) => cache.add(url)))
      )
      .then(() => self.skipWaiting())
  );
});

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
  );
});

// Cache-first with background refresh for same-origin requests so the app works 100% offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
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
