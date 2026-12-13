/* Service worker: menyimpan file game agar bisa dimainkan offline.
 * Naikkan CACHE_VERSION setiap kali Anda meng-upload versi baru. */
const CACHE_VERSION = 'jhc-v2.5.7';
const FILES = [
  './', './index.html', './privasi.html', './manifest.webmanifest',
  './css/style.css',
  './js/config.js', './js/letters.js', './js/patterns.js', './js/audio.js', './js/safe-nav.js', './js/game.js', './js/activities.js',
  // semua rekaman suara, agar bisa dipakai penuh tanpa internet
  './audio/aksi-berenang.mp3', './audio/aksi-berjalan.mp3', './audio/aksi-berlari.mp3', './audio/aksi-bernyanyi.mp3',
  './audio/aksi-berpikir.mp3', './audio/aksi-bersepeda.mp3', './audio/aksi-bertepuk-tangan.mp3',
  './audio/aksi-makan.mp3', './audio/aksi-melambai.mp3', './audio/aksi-memanjat.mp3', './audio/aksi-memasak.mp3',
  './audio/aksi-membaca.mp3', './audio/aksi-menangis.mp3', './audio/aksi-menari.mp3',
  './audio/aksi-mencuci-tangan.mp3', './audio/aksi-menggambar.mp3', './audio/aksi-menggosok-gigi.mp3',
  './audio/aksi-menulis.mp3', './audio/aksi-minum.mp3', './audio/aksi-tertawa.mp3', './audio/aksi-tidur.mp3',
  './audio/baca-ayo.mp3', './audio/baca-coba.mp3', './audio/baca-dengar.mp3', './audio/baca-itu.mp3',
  './audio/baca-susun.mp3', './audio/baca-tebak.mp3', './audio/benda-cari-sedang.mp3', './audio/benda-cari.mp3',
  './audio/benda-ini-sedang.mp3', './audio/benda-ini.mp3', './audio/benda-itu-sedang.mp3', './audio/benda-itu.mp3',
  './audio/benda-mana-sedang.mp3', './audio/benda-mana.mp3', './audio/gbr-benteng-ok.mp3', './audio/gbr-benteng.mp3',
  './audio/gbr-bukit-ok.mp3', './audio/gbr-bukit.mp3', './audio/gbr-datar-ok.mp3', './audio/gbr-datar.mp3',
  './audio/gbr-kotak-ok.mp3', './audio/gbr-kotak.mp3', './audio/gbr-lingkaran-ok.mp3', './audio/gbr-lingkaran.mp3',
  './audio/gbr-mangkuk-ok.mp3', './audio/gbr-mangkuk.mp3', './audio/gbr-miring-ok.mp3', './audio/gbr-miring.mp3',
  './audio/gbr-ombak-ok.mp3', './audio/gbr-ombak.mp3', './audio/gbr-per-ok.mp3', './audio/gbr-per.mp3',
  './audio/gbr-segitiga-ok.mp3', './audio/gbr-segitiga.mp3', './audio/gbr-spiral-ok.mp3', './audio/gbr-spiral.mp3',
  './audio/gbr-tegak-ok.mp3', './audio/gbr-tegak.mp3', './audio/gbr-zigzag-ok.mp3', './audio/gbr-zigzag.mp3',
  './audio/kata-apel.mp3', './audio/kata-baju.mp3', './audio/kata-batu.mp3', './audio/kata-bebek.mp3',
  './audio/kata-bola.mp3', './audio/kata-boneka.mp3', './audio/kata-buku.mp3', './audio/kata-bunga.mp3',
  './audio/kata-gajah.mp3', './audio/kata-gigi.mp3', './audio/kata-harimau.mp3', './audio/kata-ikan.mp3',
  './audio/kata-jagung.mp3', './audio/kata-jeruk.mp3', './audio/kata-kaki.mp3', './audio/kata-kelapa.mp3',
  './audio/kata-kelinci.mp3', './audio/kata-kepiting.mp3', './audio/kata-kereta.mp3', './audio/kata-kucing.mp3',
  './audio/kata-kuda.mp3', './audio/kata-lilin.mp3', './audio/kata-madu.mp3', './audio/kata-makan.mp3',
  './audio/kata-mandi.mp3', './audio/kata-mata.mp3', './audio/kata-minum.mp3', './audio/kata-mobil.mp3',
  './audio/kata-nasi.mp3', './audio/kata-payung.mp3', './audio/kata-pesawat.mp3', './audio/kata-pisang.mp3',
  './audio/kata-pita.mp3', './audio/kata-roti.mp3', './audio/kata-rumah.mp3', './audio/kata-sapi.mp3',
  './audio/kata-semangka.mp3', './audio/kata-sepatu.mp3', './audio/kata-sepeda.mp3', './audio/kata-susu.mp3',
  './audio/kata-telur.mp3', './audio/kata-tidur.mp3', './audio/kata-topi.mp3', './audio/n-angka.mp3',
  './audio/n-belas.mp3', './audio/n-delapan.mp3', './audio/n-dua.mp3', './audio/n-empat.mp3', './audio/n-enam.mp3',
  './audio/n-lima.mp3', './audio/n-nol.mp3', './audio/n-puluh.mp3', './audio/n-satu.mp3', './audio/n-sebelas.mp3',
  './audio/n-sembilan.mp3', './audio/n-sepuluh.mp3', './audio/n-seratus.mp3', './audio/n-tiga.mp3',
  './audio/n-tujuh.mp3', './audio/nama-ambulans.mp3', './audio/nama-anggur.mp3', './audio/nama-anjing.mp3',
  './audio/nama-apel.mp3', './audio/nama-ayam.mp3', './audio/nama-baju.mp3', './audio/nama-bebek.mp3',
  './audio/nama-biskuit.mp3', './audio/nama-bola.mp3', './audio/nama-boneka.mp3', './audio/nama-buku.mp3',
  './audio/nama-burung.mp3', './audio/nama-bus.mp3', './audio/nama-celana.mp3', './audio/nama-es-krim.mp3',
  './audio/nama-gajah.mp3', './audio/nama-gaun.mp3', './audio/nama-gunting.mp3', './audio/nama-helikopter.mp3',
  './audio/nama-hidung.mp3', './audio/nama-ikan.mp3', './audio/nama-jaket.mp3', './audio/nama-jam.mp3',
  './audio/nama-jerapah.mp3', './audio/nama-jeruk.mp3', './audio/nama-kaki.mp3', './audio/nama-kapal.mp3',
  './audio/nama-katak.mp3', './audio/nama-kaus-kaki.mp3', './audio/nama-kelinci.mp3', './audio/nama-kereta.mp3',
  './audio/nama-krayon.mp3', './audio/nama-kucing.mp3', './audio/nama-kunci.mp3', './audio/nama-kura-kura.mp3',
  './audio/nama-kursi.mp3', './audio/nama-lampu.mp3', './audio/nama-mata.mp3', './audio/nama-mobil-pemadam.mp3',
  './audio/nama-mobil.mp3', './audio/nama-monyet.mp3', './audio/nama-motor.mp3', './audio/nama-mulut.mp3',
  './audio/nama-nasi.mp3', './audio/nama-payung.mp3', './audio/nama-penggaris.mp3', './audio/nama-pensil.mp3',
  './audio/nama-pesawat.mp3', './audio/nama-pisang.mp3', './audio/nama-roti.mp3', './audio/nama-sapi.mp3',
  './audio/nama-semangka.mp3', './audio/nama-sendok.mp3', './audio/nama-sepatu.mp3', './audio/nama-sepeda.mp3',
  './audio/nama-sikat-gigi.mp3', './audio/nama-singa.mp3', './audio/nama-stroberi.mp3', './audio/nama-susu.mp3',
  './audio/nama-tangan.mp3', './audio/nama-tas.mp3', './audio/nama-televisi.mp3', './audio/nama-telinga.mp3',
  './audio/nama-telur.mp3', './audio/nama-tempat-tidur.mp3', './audio/nama-topi.mp3', './audio/nama-wortel.mp3',
  './audio/pujian-1.mp3', './audio/pujian-10.mp3', './audio/pujian-11.mp3', './audio/pujian-12.mp3',
  './audio/pujian-13.mp3', './audio/pujian-14.mp3', './audio/pujian-15.mp3', './audio/pujian-16.mp3',
  './audio/pujian-2.mp3', './audio/pujian-3.mp3', './audio/pujian-4.mp3', './audio/pujian-5.mp3',
  './audio/pujian-6.mp3', './audio/pujian-7.mp3', './audio/pujian-8.mp3', './audio/pujian-9.mp3',
  './audio/sapa-halo.mp3', './audio/semangat-1.mp3', './audio/semangat-10.mp3', './audio/semangat-2.mp3',
  './audio/semangat-3.mp3', './audio/semangat-4.mp3', './audio/semangat-5.mp3', './audio/semangat-6.mp3',
  './audio/semangat-7.mp3', './audio/semangat-8.mp3', './audio/semangat-9.mp3', './audio/suku-a.mp3',
  './audio/suku-ba.mp3', './audio/suku-be.mp3', './audio/suku-bek.mp3', './audio/suku-bil.mp3', './audio/suku-bo.mp3',
  './audio/suku-bu.mp3', './audio/suku-ci.mp3', './audio/suku-cing.mp3', './audio/suku-da.mp3', './audio/suku-di.mp3',
  './audio/suku-du.mp3', './audio/suku-dur.mp3', './audio/suku-ga.mp3', './audio/suku-gi.mp3', './audio/suku-gung.mp3',
  './audio/suku-ha.mp3', './audio/suku-i.mp3', './audio/suku-ja.mp3', './audio/suku-jah.mp3', './audio/suku-je.mp3',
  './audio/suku-ju.mp3', './audio/suku-ka.mp3', './audio/suku-kan.mp3', './audio/suku-ke.mp3', './audio/suku-ki.mp3',
  './audio/suku-ku.mp3', './audio/suku-la.mp3', './audio/suku-li.mp3', './audio/suku-lin.mp3', './audio/suku-lur.mp3',
  './audio/suku-ma.mp3', './audio/suku-mah.mp3', './audio/suku-man.mp3', './audio/suku-mang.mp3',
  './audio/suku-mau.mp3', './audio/suku-mi.mp3', './audio/suku-mo.mp3', './audio/suku-na.mp3', './audio/suku-ne.mp3',
  './audio/suku-nga.mp3', './audio/suku-num.mp3', './audio/suku-pa.mp3', './audio/suku-pe.mp3', './audio/suku-pel.mp3',
  './audio/suku-pi.mp3', './audio/suku-re.mp3', './audio/suku-ri.mp3', './audio/suku-ro.mp3', './audio/suku-ru.mp3',
  './audio/suku-ruk.mp3', './audio/suku-sa.mp3', './audio/suku-sang.mp3', './audio/suku-se.mp3', './audio/suku-si.mp3',
  './audio/suku-su.mp3', './audio/suku-ta.mp3', './audio/suku-te.mp3', './audio/suku-ti.mp3', './audio/suku-ting.mp3',
  './audio/suku-to.mp3', './audio/suku-tu.mp3', './audio/suku-wat.mp3', './audio/suku-yung.mp3',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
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
