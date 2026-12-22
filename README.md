# Jejak Huruf Ceria 🎈

Game edukasi untuk anak usia sekitar 4 tahun, berbahasa Indonesia. Bisa dimainkan di HP, tablet, dan laptop, juga **offline** setelah dibuka sekali (PWA).

## Isi kegiatan
| Kegiatan | Keterangan |
|---|---|
| ✏️ Huruf | Menulis huruf A–Z: huruf besar, huruf kecil, dan gabungan (Aa), dengan garis bantu buku tulis |
| 🔢 Angka | Menulis angka 0–100, dengan gambar benda dan batang puluhan |
| 📖 Membaca | Suku kata: bo-la, man-di, se-pa-tu (Baca, Susun, Tebak) |
| 🧸 Benda | Tebak gambar benda |
| 🗣️ English | Kartu kosakata dan kuis bahasa Inggris |
| 🔴🔵 Pola | Melanjutkan pola AB, AAB, ABC |
| 🐰 Coding | Menyusun arah panah agar kelinci sampai ke wortel |
| 🎨 Mewarnai | 22 gambar dengan contoh berwarna, 18 warna, alat Kuas, Isi, dan Hapus |

## Fitur aman untuk anak
- Tombol penting (Beranda, Menu, Suara, Lewati, Orang Tua) harus **ditahan 1,5 detik**.
- Saat menulis, hanya satu jari yang dibaca. Sentuhan telapak tangan diabaikan.
- Tanpa iklan dan tanpa login. Kemajuan hanya disimpan di perangkat.

## Menjalankan
Tidak perlu build. Buka `index.html`, atau upload folder ini ke Netlify. Panduannya ada di `PANDUAN-NETLIFY.md`.

## Pengaturan dan suara
- `js/config.js`: link dukungan, daftar rekaman pujian dan penyemangat, serta pengaturan rekaman suara.
- `audio/`: rekaman suara sendiri. Lihat `PANDUAN-SUARA.md` dan `DAFTAR-REKAMAN.md`.
- Setiap kali memperbarui, naikkan `CACHE_VERSION` di `sw.js`.
