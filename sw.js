// Menyimpan halaman pembuka saja, supaya tetap tampil tanpa internet. Tidak menyentuh data DAPEN.
const SIMPANAN = 'dapen-pembuka-1';
const BERKAS = ['./', 'ikon.svg', 'kata-dapen.png', 'ikon-192.png', 'manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SIMPANAN).then((c) => c.addAll(BERKAS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((k) => Promise.all(k.filter((n) => n.startsWith('dapen-pembuka-') && n !== SIMPANAN).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
