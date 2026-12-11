/* Service worker: menyimpan file game agar bisa dimainkan offline.
 * Naikkan CACHE_VERSION setiap kali Anda meng-upload versi baru. */
const CACHE_VERSION = 'jhc-v2.5.2';
const FILES = [
  './', './index.html', './privasi.html', './manifest.webmanifest',
  './css/style.css',
  './js/config.js', './js/letters.js', './js/patterns.js', './js/audio.js', './js/safe-nav.js', './js/game.js', './js/activities.js',
  './audio/pujian-1.mp3', './audio/pujian-2.mp3', './audio/pujian-3.mp3', './audio/pujian-4.mp3',
  './audio/semangat-1.mp3', './audio/sapa-halo.mp3',
  './audio/suku-bo.mp3', './audio/suku-la.mp3', './audio/suku-ma.mp3', './audio/suku-ka.mp3',
  './audio/n-angka.mp3', './audio/n-nol.mp3', './audio/n-satu.mp3', './audio/n-dua.mp3', './audio/n-tiga.mp3', './audio/n-empat.mp3', './audio/n-lima.mp3', './audio/n-enam.mp3', './audio/n-tujuh.mp3', './audio/n-delapan.mp3', './audio/n-sembilan.mp3', './audio/n-sepuluh.mp3', './audio/n-sebelas.mp3', './audio/n-belas.mp3', './audio/n-puluh.mp3', './audio/n-seratus.mp3',
  './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Jaringan dulu (agar selalu versi terbaru), cache bila offline.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        // simpan hanya respons utuh (rekaman suara bisa dikirim sebagian/206)
        if (res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) =>
        r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
