// Menyimpan game di browser supaya tetap bisa dibuka tanpa internet. Versi terbaru dipakai saat ada internet.
const NAMA = 'cilegon-undercover';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(NAMA), kunci = u.origin + u.pathname;
    try { const r = await fetch(e.request); if (r.ok) await c.put(kunci, r.clone()); return r; }
    catch (g) { const r = await c.match(kunci); if (r) return r; throw g; }
  })());
});
