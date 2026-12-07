// Uygulama kabuğunu önbellekte tutar (hızlı açılış); veri her zaman ağdan gelir.
const KABUK = 'rehberlik-v133';
const DOSYALAR = ['./', 'index.html', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png', 'ikon-180.png', 'at.png', 'tesbihat.json', 'kus-k-1.png', 'kus-k-1-s.png', 'kus-k-2.png', 'kus-k-2-s.png', 'kus-k-3.png', 'kus-k-3-s.png', 'kus-k-4.png', 'kus-k-4-s.png', 'kus-k-5.png', 'kus-k-5-s.png', 'kus-k-6.png', 'kus-k-6-s.png', 'kus-k-7.png', 'kus-k-7-s.png', 'kus-k-8.png', 'kus-k-8-s.png', 'kus-e-1.png', 'kus-e-1-s.png', 'kus-e-2.png', 'kus-e-2-s.png', 'kus-e-3.png', 'kus-e-3-s.png', 'kus-e-4.png', 'kus-e-4-s.png', 'kus-e-5.png', 'kus-e-5-s.png', 'kus-e-6.png', 'kus-e-6-s.png', 'kus-e-7.png', 'kus-e-7-s.png', 'kus-e-8.png', 'kus-e-8-s.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(KABUK).then(function (c) { return c.addAll(DOSYALAR); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (adlar) {
    return Promise.all(adlar.filter(function (a) { return a !== KABUK; }).map(function (a) { return caches.delete(a); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // Apps Script verisi: dokunma
  // Önce ağ (güncelleme hemen gelsin), ağ yoksa önbellek
  // no-cache: GitHub'ın 10 dk'lık önbelleğini atla → güncelleme uygulamaya hemen gelir
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    const kopya = r.clone();
    caches.open(KABUK).then(function (c) { c.put(e.request, kopya); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
