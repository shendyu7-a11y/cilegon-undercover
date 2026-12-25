// Menyimpan game di browser supaya tetap bisa dibuka tanpa internet. Versi terbaru dipakai saat ada internet.
const NAMA = 'cilegon-undercover';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // no-cache: tanya server dulu, karena GitHub Pages menyuruh browser memakai salinan lama selama 10 menit
  e.respondWith((async () => {
    const c = await caches.open(NAMA), kunci = u.origin + u.pathname;
    try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) await c.put(kunci, r.clone()); return r; }
    catch (g) { const r = await c.match(kunci); if (r) return r; throw g; }
  })());
});
