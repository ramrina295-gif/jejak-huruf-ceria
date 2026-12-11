/* =========================================================================
 * Jejak Huruf Ceria — PENGATURAN PEMILIK SITUS
 * -------------------------------------------------------------------------
 * Ubah file ini sebelum upload ke Netlify. Tidak perlu menyentuh file lain.
 * Biarkan url kosong ('') untuk menyembunyikan tombolnya.
 * Tautan hanya tampil di "Area Orang Tua" (dibuka dengan tombol tahan 1,5 detik),
 * jadi anak tidak bisa membukanya secara tidak sengaja.
 * ========================================================================= */
window.JHC_CONFIG = {
  appName: 'Jejak Huruf Ceria',
  version: '2.4.0',

  /* Rekaman suara sendiri (paling alami). Ubah enabled ke true, lalu taruh file MP3
   * di folder audio/. Nama file: huruf-a-besar.mp3, huruf-a-kecil.mp3,
   * huruf-a-gabungan.mp3, angka-0.mp3 ... angka-100.mp3.
   * File yang belum ada otomatis memakai suara komputer. Lihat PANDUAN-SUARA.md. */
  /* Rekaman pujian, diputar acak setiap anak berhasil. Cukup taruh file
   * pujian-2.mp3 ... pujian-8.mp3 di folder audio/ (yang belum ada dilewati).
   * Kosongkan ([]) untuk kembali ke pujian suara komputer. */
  praise: ['audio/pujian-1.mp3', 'audio/pujian-2.mp3', 'audio/pujian-3.mp3', 'audio/pujian-4.mp3',
           'audio/pujian-5.mp3', 'audio/pujian-6.mp3', 'audio/pujian-7.mp3', 'audio/pujian-8.mp3'],

  /* Rekaman penyemangat saat anak menjawab salah (paling sering sekali tiap 15 detik).
   * Taruh semangat-1.mp3 ... semangat-4.mp3 di folder audio/. */
  encourage: ['audio/semangat-1.mp3', 'audio/semangat-2.mp3', 'audio/semangat-3.mp3', 'audio/semangat-4.mp3'],

  recordings: {
    enabled: true,
    folder: 'audio/',
    /* Angka dari potongan rekaman (16 file: n-angka, n-nol … n-sembilan, n-sepuluh,
     * n-sebelas, n-belas, n-puluh, n-seratus). Ubah ke true setelah semua file ada,
     * maka angka 0–100 diucapkan dengan suara rekaman, mis. 37 = tiga + puluh + tujuh. */
    numberParts: false
  },

  support: {
    title: 'Dukung Jejak Huruf Ceria',
    text: 'Game ini gratis dan tanpa iklan. Kalau bermanfaat untuk si kecil, Anda bisa ' +
          'mendukung pembuatnya atau membeli paket lembar kerja cetak.',
    links: [
      // Contoh (isi dengan link milik Anda):
      // { label: '☕ Traktir via Saweria', url: 'https://saweria.co/NAMA_ANDA' },
      // { label: '🎁 Dukung via Trakteer', url: 'https://trakteer.id/NAMA_ANDA' },
      // { label: '📄 Paket Lembar Kerja (PDF)', url: 'https://lynk.id/NAMA_ANDA' },
      // { label: '🏫 Lisensi untuk PAUD/TK', url: 'https://wa.me/62xxxxxxxxxx' }
    ]
  }
};
