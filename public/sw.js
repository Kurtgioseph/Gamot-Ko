const CACHE_NAME = 'gamot-ko-offline-v12';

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
  ''./medicines/salicylic-acid-solution.jpg',
  './medicines/brands/advil.jpg',
  './medicines/brands/allerta.jpg',
  './medicines/brands/alnix.jpg',
  './medicines/brands/amoxil.webp',
  './medicines/brands/amvasc.webp',
  './medicines/brands/antamin.webp',
  './medicines/brands/asmalin.webp',
  './medicines/brands/aspilets.webp',
  './medicines/brands/augmentin.webp',
  './medicines/brands/avamax.webp',
  './medicines/brands/azithromycin-500--azithro.webp',
  './medicines/brands/bactroban.webp',
  './medicines/brands/benadryl-ah.webp',
  './medicines/brands/benadryl.webp',
  './medicines/brands/betadine.webp',
  './medicines/brands/betamethasone-cream--betnovate.webp',
  './medicines/brands/bilaxten.webp',
  './medicines/brands/bioflu.webp',
  './medicines/brands/biogesic-for-kids.jpg',
  './medicines/brands/biogesic.webp',
  './medicines/brands/bisoprolol-5--concor.webp',
  './medicines/brands/budesonide-formoterol--symbicort-rapihaler.webp',
  './medicines/brands/budesonide-formoterol--symbicort-turbuhaler.webp',
  './medicines/brands/budesonide-nebule--budecort-respules.webp',
  './medicines/brands/calpol.jpg',
  './medicines/brands/ceelin.webp',
  './medicines/brands/cefalin.webp',
  './medicines/brands/cetirizine-syrup--allerkid.webp',
  './medicines/brands/cetirizine-syrup--alnix.webp',
  './medicines/brands/claritin.jpg',
  './medicines/brands/clobetasol-cream--dermovate.webp',
  './medicines/brands/clobetasol-cream--glevate.webp',
  './medicines/brands/clotrimazole-cream--canesten.webp',
  './medicines/brands/co-amoxiclav-625--amoclav.webp',
  './medicines/brands/cozaar.webp',
  './medicines/brands/decolgen.webp',
  './medicines/brands/diatabs.webp',
  './medicines/brands/dolfenal.jpg',
  './medicines/brands/doxofylline-400--ansimar.webp',
  './medicines/brands/doxofylline-400--dilatair.webp',
  './medicines/brands/doxofylline-400--doxofix.webp',
  './medicines/brands/enalapril-10--hypace.webp',
  './medicines/brands/eye-mo-red-eyes.webp',
  './medicines/brands/flanax.webp',
  './medicines/brands/fluticasone-nasal--avamys.webp',
  './medicines/brands/fluticasone-salmeterol--salmeflo.webp',
  './medicines/brands/fluticasone-salmeterol--saltrol.webp',
  './medicines/brands/fluticasone-salmeterol--seretide-evohaler.webp',
  './medicines/brands/foskina.webp',
  './medicines/brands/fusidic-acid-cream--fucidin.webp',
  './medicines/brands/gardan.jpg',
  './medicines/brands/himox.webp',
  './medicines/brands/hydrite.webp',
  './medicines/brands/hydrocortisone-cream--cortizan.webp',
  './medicines/brands/hydrocortisone-cream--eczacort.webp',
  './medicines/brands/hydrocortisone-cream--hovicor.webp',
  './medicines/brands/hydroxyzine-25--sedazine.jpg',
  './medicines/brands/immunpro.webp',
  './medicines/brands/imodium.webp',
  './medicines/brands/ipratropium-salbutamol-nebule--combivent-udv.webp',
  './medicines/brands/ipratropium-salbutamol-nebule--duavent.webp',
  './medicines/brands/irbesartan-150--aprovel.webp',
  './medicines/brands/irbesartan-150--irbezyd.webp',
  './medicines/brands/levocetirizine-5--allerzet.webp',
  './medicines/brands/lifezar.webp',
  './medicines/brands/lipitor.webp',
  './medicines/brands/losartan-hctz--combizar.webp',
  './medicines/brands/losec.webp',
  './medicines/brands/maalox-plus.webp',
  './medicines/brands/medicol-advance.webp',
  './medicines/brands/metoprolol-50--betaloc.jpg',
  './medicines/brands/metoprolol-50--neobloc.webp',
  './medicines/brands/mometasone-cream--elica.webp',
  './medicines/brands/mometasone-cream--momate.webp',
  './medicines/brands/mometasone-nasal--momeclir.webp',
  './medicines/brands/mometasone-nasal--nasonex.webp',
  './medicines/brands/montelukast-10--kast.webp',
  './medicines/brands/montiget.webp',
  './medicines/brands/muconase.webp',
  './medicines/brands/mucosolvan.webp',
  './medicines/brands/natravox.webp',
  './medicines/brands/neurobion.webp',
  './medicines/brands/nifedipine-30--adalat-gits.webp',
  './medicines/brands/nizoral-cream.webp',
  './medicines/brands/norvasc.webp',
  './medicines/brands/olmesartan-20--alzor.webp',
  './medicines/brands/olmesartan-20--olmetec.webp',
  './medicines/brands/olopatadine-eyedrops--patanol.webp',
  './medicines/brands/omepron.webp',
  './medicines/brands/panadol.jpg',
  './medicines/brands/pedialyte.webp',
  './medicines/brands/petroleum-jelly--vaseline-healing-jelly.webp',
  './medicines/brands/pharex-b-complex.webp',
  './medicines/brands/ponstan.jpg',
  './medicines/brands/poten-cee.webp',
  './medicines/brands/prednisone-20--prolix.webp',
  './medicines/brands/risek.webp',
  './medicines/brands/robitussin-dm.webp',
  './medicines/brands/robitussin-expectorant.webp',
  './medicines/brands/salbutamol-nebule--asmalin-pulmoneb.webp',
  './medicines/brands/salbutamol-nebule--ventolin-nebules.webp',
  './medicines/brands/salbutamol-tablet--ritemed-salbutamol.webp',
  './medicines/brands/salinase.webp',
  './medicines/brands/silver-sulfadiazine--flammazine.webp',
  './medicines/brands/skelan.webp',
  './medicines/brands/systane.webp',
  './medicines/brands/telfast.webp',
  './medicines/brands/telmisartan-40--micardis.webp',
  './medicines/brands/tempra.jpg',
  './medicines/brands/terbinafine-cream--lamisil.webp',
  './medicines/brands/tylenol.jpg',
  './medicines/brands/valsartan-80--diovan.jpg',
  './medicines/brands/valsartan-80--tareg.webp',
  './medicines/brands/ventolin.webp',
  './medicines/brands/virlix.jpg',
  './medicines/brands/xyzal.webp',
  './medicines/brands/zinc-oxide-ointment--calmoseptine.webp',
  './medicines/brands/zithromax.webp',
  './medicines/brands/zyrtec.jpg',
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
