# Panduan Suara — Jejak Huruf Ceria

Ada 3 cara membuat suara game lebih luwes, dari yang paling mudah.

## 1. Pilih suara yang lebih bagus (tanpa mengubah file)
1. Di Beranda, **tahan tombol 👨‍👩‍👧 Orang Tua** selama 1,5 detik.
2. Di bagian **Suara**:
   - **Pilih suara**: suara bertanda *Natural*, *Online*, atau *Google* biasanya paling luwes.
   - **Kecepatan**: *Sedang* adalah bawaan. Pilih *Pelan* untuk anak yang baru belajar.
   - **Nada**: *Normal* terdengar paling alami. *Lebih ceria* sedikit lebih tinggi.
   - Tekan **🔊 Coba Suara** untuk mendengar hasilnya.
3. Pengaturan ini tersimpan di perangkat itu saja.

Suara apa saja yang tersedia bergantung pada **browser dan perangkat**:

| Perangkat | Cara mendapatkan suara terbaik |
|---|---|
| Laptop Windows | Buka game di **Microsoft Edge**, lalu pilih **"Gadis Online (Natural)"**. Ini yang paling mirip manusia. Di Chrome, pilih **"Google Bahasa Indonesia"**. |
| HP/tablet Android | Setelan → Aksesibilitas → **Output text-to-speech** → mesin **Google** → ikon ⚙️ → **Instal data suara** → Indonesia. Coba beberapa varian suara. |
| iPad/iPhone | Pengaturan → Aksesibilitas → **Konten Lisan** → Suara → **Indonesia** → unduh **Damayanti (Ditingkatkan/Enhanced)**. |

## 1b. Rekaman pujian (sudah aktif)
File **`audio/pujian-1.mp3`** ("Kamu berhasil, good job!") diputar setiap kali anak berhasil: selesai menulis huruf atau angka, menjawab benar, menyusun kata, dan memenangkan coding. Setelah rekaman selesai, suara komputer melanjutkan, misalnya "Kamu sudah menulis huruf A."

Untuk menambah variasi:
1. Rekam pujian lain, misalnya "Hebat sekali!" atau "Pintar!", lalu simpan sebagai `audio/pujian-2.mp3`, `audio/pujian-3.mp3`, dan seterusnya.
2. Tidak perlu mengubah pengaturan: `pujian-1` sampai `pujian-8` sudah terdaftar di `js/config.js`, dan file yang belum ada dilewati otomatis. Game memilih salah satu secara acak.
3. Untuk kembali ke pujian suara komputer, kosongkan daftarnya: `praise: []`.

## 2. Rekam suara sendiri (paling alami)
Suara Anda sendiri, atau suara guru, akan terdengar paling hangat bagi anak.

1. Rekam pakai aplikasi perekam di HP, misalnya *Perekam Suara* atau *Voice Memos*. Ucapkan dengan ceria dan pelan.
2. Simpan atau ubah ke format **MP3**. Bisa pakai situs konversi gratis, misalnya cari "m4a to mp3".
3. Beri nama file **persis** seperti tabel di bawah, semuanya huruf kecil.
4. Masukkan semua file ke folder **`audio/`** di dalam folder game.
5. Buka **`js/config.js`** dan ubah `enabled: false` menjadi **`enabled: true`**.
6. Naikkan versi di `sw.js` (misalnya `jhc-v2.1.0` → `jhc-v2.1.1`), lalu upload ulang ke Netlify.

Rekamannya **tidak harus lengkap**. File yang belum ada otomatis memakai suara komputer, jadi Anda bisa mulai dari beberapa huruf dulu.

Tips rekaman: rekam di ruangan sunyi, jarak HP sekitar satu jengkal, panjang setiap file 2–4 detik, dan potong jeda kosong di awal dan akhir.

### Daftar file huruf
| Nama file | Kalimat yang diucapkan |
|---|---|
| `huruf-a-besar.mp3` | Ini huruf A besar. A, untuk Apel! |
| `huruf-a-kecil.mp3` | Ini huruf a kecil. a, untuk apel! |
| `huruf-a-gabungan.mp3` | Ini huruf A besar, dan a kecil. A, untuk Apel! |
| `huruf-b-besar.mp3` | Ini huruf B besar. B, untuk Bola! |
| `huruf-b-kecil.mp3` | Ini huruf b kecil. b, untuk bola! |
| `huruf-b-gabungan.mp3` | Ini huruf B besar, dan b kecil. B, untuk Bola! |
| `huruf-c-besar.mp3` | Ini huruf C besar. C, untuk Cicak! |
| `huruf-c-kecil.mp3` | Ini huruf c kecil. c, untuk cicak! |
| `huruf-c-gabungan.mp3` | Ini huruf C besar, dan c kecil. C, untuk Cicak! |
| `huruf-d-besar.mp3` | Ini huruf D besar. D, untuk Domba! |
| `huruf-d-kecil.mp3` | Ini huruf d kecil. d, untuk domba! |
| `huruf-d-gabungan.mp3` | Ini huruf D besar, dan d kecil. D, untuk Domba! |
| `huruf-e-besar.mp3` | Ini huruf E besar. E, untuk Ember! |
| `huruf-e-kecil.mp3` | Ini huruf e kecil. e, untuk ember! |
| `huruf-e-gabungan.mp3` | Ini huruf E besar, dan e kecil. E, untuk Ember! |
| `huruf-f-besar.mp3` | Ini huruf F besar. F, untuk Foto! |
| `huruf-f-kecil.mp3` | Ini huruf f kecil. f, untuk foto! |
| `huruf-f-gabungan.mp3` | Ini huruf F besar, dan f kecil. F, untuk Foto! |
| `huruf-g-besar.mp3` | Ini huruf G besar. G, untuk Gajah! |
| `huruf-g-kecil.mp3` | Ini huruf g kecil. g, untuk gajah! |
| `huruf-g-gabungan.mp3` | Ini huruf G besar, dan g kecil. G, untuk Gajah! |
| `huruf-h-besar.mp3` | Ini huruf H besar. H, untuk Harimau! |
| `huruf-h-kecil.mp3` | Ini huruf h kecil. h, untuk harimau! |
| `huruf-h-gabungan.mp3` | Ini huruf H besar, dan h kecil. H, untuk Harimau! |
| `huruf-i-besar.mp3` | Ini huruf I besar. I, untuk Ikan! |
| `huruf-i-kecil.mp3` | Ini huruf i kecil. i, untuk ikan! |
| `huruf-i-gabungan.mp3` | Ini huruf I besar, dan i kecil. I, untuk Ikan! |
| `huruf-j-besar.mp3` | Ini huruf J besar. J, untuk Jeruk! |
| `huruf-j-kecil.mp3` | Ini huruf j kecil. j, untuk jeruk! |
| `huruf-j-gabungan.mp3` | Ini huruf J besar, dan j kecil. J, untuk Jeruk! |
| `huruf-k-besar.mp3` | Ini huruf K besar. K, untuk Kucing! |
| `huruf-k-kecil.mp3` | Ini huruf k kecil. k, untuk kucing! |
| `huruf-k-gabungan.mp3` | Ini huruf K besar, dan k kecil. K, untuk Kucing! |
| `huruf-l-besar.mp3` | Ini huruf L besar. L, untuk Lampu! |
| `huruf-l-kecil.mp3` | Ini huruf l kecil. l, untuk lampu! |
| `huruf-l-gabungan.mp3` | Ini huruf L besar, dan l kecil. L, untuk Lampu! |
| `huruf-m-besar.mp3` | Ini huruf M besar. M, untuk Mobil! |
| `huruf-m-kecil.mp3` | Ini huruf m kecil. m, untuk mobil! |
| `huruf-m-gabungan.mp3` | Ini huruf M besar, dan m kecil. M, untuk Mobil! |
| `huruf-n-besar.mp3` | Ini huruf N besar. N, untuk Nanas! |
| `huruf-n-kecil.mp3` | Ini huruf n kecil. n, untuk nanas! |
| `huruf-n-gabungan.mp3` | Ini huruf N besar, dan n kecil. N, untuk Nanas! |
| `huruf-o-besar.mp3` | Ini huruf O besar. O, untuk Onta! |
| `huruf-o-kecil.mp3` | Ini huruf o kecil. o, untuk onta! |
| `huruf-o-gabungan.mp3` | Ini huruf O besar, dan o kecil. O, untuk Onta! |
| `huruf-p-besar.mp3` | Ini huruf P besar. P, untuk Pisang! |
| `huruf-p-kecil.mp3` | Ini huruf p kecil. p, untuk pisang! |
| `huruf-p-gabungan.mp3` | Ini huruf P besar, dan p kecil. P, untuk Pisang! |
| `huruf-q-besar.mp3` | Ini huruf Q besar. Q, untuk Quran! |
| `huruf-q-kecil.mp3` | Ini huruf q kecil. q, untuk quran! |
| `huruf-q-gabungan.mp3` | Ini huruf Q besar, dan q kecil. Q, untuk Quran! |
| `huruf-r-besar.mp3` | Ini huruf R besar. R, untuk Rumah! |
| `huruf-r-kecil.mp3` | Ini huruf r kecil. r, untuk rumah! |
| `huruf-r-gabungan.mp3` | Ini huruf R besar, dan r kecil. R, untuk Rumah! |
| `huruf-s-besar.mp3` | Ini huruf S besar. S, untuk Sapi! |
| `huruf-s-kecil.mp3` | Ini huruf s kecil. s, untuk sapi! |
| `huruf-s-gabungan.mp3` | Ini huruf S besar, dan s kecil. S, untuk Sapi! |
| `huruf-t-besar.mp3` | Ini huruf T besar. T, untuk Topi! |
| `huruf-t-kecil.mp3` | Ini huruf t kecil. t, untuk topi! |
| `huruf-t-gabungan.mp3` | Ini huruf T besar, dan t kecil. T, untuk Topi! |
| `huruf-u-besar.mp3` | Ini huruf U besar. U, untuk Ulat! |
| `huruf-u-kecil.mp3` | Ini huruf u kecil. u, untuk ulat! |
| `huruf-u-gabungan.mp3` | Ini huruf U besar, dan u kecil. U, untuk Ulat! |
| `huruf-v-besar.mp3` | Ini huruf V besar. V, untuk Vas! |
| `huruf-v-kecil.mp3` | Ini huruf v kecil. v, untuk vas! |
| `huruf-v-gabungan.mp3` | Ini huruf V besar, dan v kecil. V, untuk Vas! |
| `huruf-w-besar.mp3` | Ini huruf W besar. W, untuk Wortel! |
| `huruf-w-kecil.mp3` | Ini huruf w kecil. w, untuk wortel! |
| `huruf-w-gabungan.mp3` | Ini huruf W besar, dan w kecil. W, untuk Wortel! |
| `huruf-x-besar.mp3` | Ini huruf X besar. X, untuk Xilofon! |
| `huruf-x-kecil.mp3` | Ini huruf x kecil. x, untuk xilofon! |
| `huruf-x-gabungan.mp3` | Ini huruf X besar, dan x kecil. X, untuk Xilofon! |
| `huruf-y-besar.mp3` | Ini huruf Y besar. Y, untuk Yoyo! |
| `huruf-y-kecil.mp3` | Ini huruf y kecil. y, untuk yoyo! |
| `huruf-y-gabungan.mp3` | Ini huruf Y besar, dan y kecil. Y, untuk Yoyo! |
| `huruf-z-besar.mp3` | Ini huruf Z besar. Z, untuk Zebra! |
| `huruf-z-kecil.mp3` | Ini huruf z kecil. z, untuk zebra! |
| `huruf-z-gabungan.mp3` | Ini huruf Z besar, dan z kecil. Z, untuk Zebra! |

### Daftar file angka
| Nama file | Kalimat yang diucapkan |
|---|---|
| `angka-0.mp3` | Angka nol. Nol artinya kosong, seperti piring kosong. |
| `angka-1.mp3` | Angka satu. Ada satu apel. |
| `angka-2.mp3` | Angka dua. Ada dua anak ayam. |
| `angka-3.mp3` | Angka tiga. Ada tiga balon. |
| `angka-4.mp3` | Angka empat. Ada empat mobil. |
| `angka-5.mp3` | Angka lima. Ada lima bintang. |
| `angka-6.mp3` | Angka enam. Ada enam ikan. |
| `angka-7.mp3` | Angka tujuh. Ada tujuh bunga. |
| `angka-8.mp3` | Angka delapan. Ada delapan stroberi. |
| `angka-9.mp3` | Angka sembilan. Ada sembilan kupu-kupu. |
| `angka-10.mp3` | Angka sepuluh. Ada sepuluh kue. |
| `angka-11.mp3` | Angka sebelas. Sepuluh, ditambah satu. |
| `angka-12.mp3` | Angka dua belas. Sepuluh, ditambah dua. |
| `angka-13.mp3` | Angka tiga belas. Sepuluh, ditambah tiga. |
| `angka-14.mp3` | Angka empat belas. Sepuluh, ditambah empat. |
| `angka-15.mp3` | Angka lima belas. Sepuluh, ditambah lima. |
| `angka-16.mp3` | Angka enam belas. Sepuluh, ditambah enam. |
| `angka-17.mp3` | Angka tujuh belas. Sepuluh, ditambah tujuh. |
| `angka-18.mp3` | Angka delapan belas. Sepuluh, ditambah delapan. |
| `angka-19.mp3` | Angka sembilan belas. Sepuluh, ditambah sembilan. |
| `angka-20.mp3` | Angka dua puluh. Ada dua kelompok sepuluh. |
| `angka-21.mp3` | Angka dua puluh satu. Dua puluh, ditambah satu. |
| `angka-22.mp3` | Angka dua puluh dua. Dua puluh, ditambah dua. |
| `angka-23.mp3` | Angka dua puluh tiga. Dua puluh, ditambah tiga. |
| `angka-24.mp3` | Angka dua puluh empat. Dua puluh, ditambah empat. |
| `angka-25.mp3` | Angka dua puluh lima. Dua puluh, ditambah lima. |
| `angka-26.mp3` | Angka dua puluh enam. Dua puluh, ditambah enam. |
| `angka-27.mp3` | Angka dua puluh tujuh. Dua puluh, ditambah tujuh. |
| `angka-28.mp3` | Angka dua puluh delapan. Dua puluh, ditambah delapan. |
| `angka-29.mp3` | Angka dua puluh sembilan. Dua puluh, ditambah sembilan. |
| `angka-30.mp3` | Angka tiga puluh. Ada tiga kelompok sepuluh. |
| `angka-31.mp3` | Angka tiga puluh satu. Tiga puluh, ditambah satu. |
| `angka-32.mp3` | Angka tiga puluh dua. Tiga puluh, ditambah dua. |
| `angka-33.mp3` | Angka tiga puluh tiga. Tiga puluh, ditambah tiga. |
| `angka-34.mp3` | Angka tiga puluh empat. Tiga puluh, ditambah empat. |
| `angka-35.mp3` | Angka tiga puluh lima. Tiga puluh, ditambah lima. |
| `angka-36.mp3` | Angka tiga puluh enam. Tiga puluh, ditambah enam. |
| `angka-37.mp3` | Angka tiga puluh tujuh. Tiga puluh, ditambah tujuh. |
| `angka-38.mp3` | Angka tiga puluh delapan. Tiga puluh, ditambah delapan. |
| `angka-39.mp3` | Angka tiga puluh sembilan. Tiga puluh, ditambah sembilan. |
| `angka-40.mp3` | Angka empat puluh. Ada empat kelompok sepuluh. |
| `angka-41.mp3` | Angka empat puluh satu. Empat puluh, ditambah satu. |
| `angka-42.mp3` | Angka empat puluh dua. Empat puluh, ditambah dua. |
| `angka-43.mp3` | Angka empat puluh tiga. Empat puluh, ditambah tiga. |
| `angka-44.mp3` | Angka empat puluh empat. Empat puluh, ditambah empat. |
| `angka-45.mp3` | Angka empat puluh lima. Empat puluh, ditambah lima. |
| `angka-46.mp3` | Angka empat puluh enam. Empat puluh, ditambah enam. |
| `angka-47.mp3` | Angka empat puluh tujuh. Empat puluh, ditambah tujuh. |
| `angka-48.mp3` | Angka empat puluh delapan. Empat puluh, ditambah delapan. |
| `angka-49.mp3` | Angka empat puluh sembilan. Empat puluh, ditambah sembilan. |
| `angka-50.mp3` | Angka lima puluh. Ada lima kelompok sepuluh. |
| `angka-51.mp3` | Angka lima puluh satu. Lima puluh, ditambah satu. |
| `angka-52.mp3` | Angka lima puluh dua. Lima puluh, ditambah dua. |
| `angka-53.mp3` | Angka lima puluh tiga. Lima puluh, ditambah tiga. |
| `angka-54.mp3` | Angka lima puluh empat. Lima puluh, ditambah empat. |
| `angka-55.mp3` | Angka lima puluh lima. Lima puluh, ditambah lima. |
| `angka-56.mp3` | Angka lima puluh enam. Lima puluh, ditambah enam. |
| `angka-57.mp3` | Angka lima puluh tujuh. Lima puluh, ditambah tujuh. |
| `angka-58.mp3` | Angka lima puluh delapan. Lima puluh, ditambah delapan. |
| `angka-59.mp3` | Angka lima puluh sembilan. Lima puluh, ditambah sembilan. |
| `angka-60.mp3` | Angka enam puluh. Ada enam kelompok sepuluh. |
| `angka-61.mp3` | Angka enam puluh satu. Enam puluh, ditambah satu. |
| `angka-62.mp3` | Angka enam puluh dua. Enam puluh, ditambah dua. |
| `angka-63.mp3` | Angka enam puluh tiga. Enam puluh, ditambah tiga. |
| `angka-64.mp3` | Angka enam puluh empat. Enam puluh, ditambah empat. |
| `angka-65.mp3` | Angka enam puluh lima. Enam puluh, ditambah lima. |
| `angka-66.mp3` | Angka enam puluh enam. Enam puluh, ditambah enam. |
| `angka-67.mp3` | Angka enam puluh tujuh. Enam puluh, ditambah tujuh. |
| `angka-68.mp3` | Angka enam puluh delapan. Enam puluh, ditambah delapan. |
| `angka-69.mp3` | Angka enam puluh sembilan. Enam puluh, ditambah sembilan. |
| `angka-70.mp3` | Angka tujuh puluh. Ada tujuh kelompok sepuluh. |
| `angka-71.mp3` | Angka tujuh puluh satu. Tujuh puluh, ditambah satu. |
| `angka-72.mp3` | Angka tujuh puluh dua. Tujuh puluh, ditambah dua. |
| `angka-73.mp3` | Angka tujuh puluh tiga. Tujuh puluh, ditambah tiga. |
| `angka-74.mp3` | Angka tujuh puluh empat. Tujuh puluh, ditambah empat. |
| `angka-75.mp3` | Angka tujuh puluh lima. Tujuh puluh, ditambah lima. |
| `angka-76.mp3` | Angka tujuh puluh enam. Tujuh puluh, ditambah enam. |
| `angka-77.mp3` | Angka tujuh puluh tujuh. Tujuh puluh, ditambah tujuh. |
| `angka-78.mp3` | Angka tujuh puluh delapan. Tujuh puluh, ditambah delapan. |
| `angka-79.mp3` | Angka tujuh puluh sembilan. Tujuh puluh, ditambah sembilan. |
| `angka-80.mp3` | Angka delapan puluh. Ada delapan kelompok sepuluh. |
| `angka-81.mp3` | Angka delapan puluh satu. Delapan puluh, ditambah satu. |
| `angka-82.mp3` | Angka delapan puluh dua. Delapan puluh, ditambah dua. |
| `angka-83.mp3` | Angka delapan puluh tiga. Delapan puluh, ditambah tiga. |
| `angka-84.mp3` | Angka delapan puluh empat. Delapan puluh, ditambah empat. |
| `angka-85.mp3` | Angka delapan puluh lima. Delapan puluh, ditambah lima. |
| `angka-86.mp3` | Angka delapan puluh enam. Delapan puluh, ditambah enam. |
| `angka-87.mp3` | Angka delapan puluh tujuh. Delapan puluh, ditambah tujuh. |
| `angka-88.mp3` | Angka delapan puluh delapan. Delapan puluh, ditambah delapan. |
| `angka-89.mp3` | Angka delapan puluh sembilan. Delapan puluh, ditambah sembilan. |
| `angka-90.mp3` | Angka sembilan puluh. Ada sembilan kelompok sepuluh. |
| `angka-91.mp3` | Angka sembilan puluh satu. Sembilan puluh, ditambah satu. |
| `angka-92.mp3` | Angka sembilan puluh dua. Sembilan puluh, ditambah dua. |
| `angka-93.mp3` | Angka sembilan puluh tiga. Sembilan puluh, ditambah tiga. |
| `angka-94.mp3` | Angka sembilan puluh empat. Sembilan puluh, ditambah empat. |
| `angka-95.mp3` | Angka sembilan puluh lima. Sembilan puluh, ditambah lima. |
| `angka-96.mp3` | Angka sembilan puluh enam. Sembilan puluh, ditambah enam. |
| `angka-97.mp3` | Angka sembilan puluh tujuh. Sembilan puluh, ditambah tujuh. |
| `angka-98.mp3` | Angka sembilan puluh delapan. Sembilan puluh, ditambah delapan. |
| `angka-99.mp3` | Angka sembilan puluh sembilan. Sembilan puluh, ditambah sembilan. |
| `angka-100.mp3` | Angka seratus! Seratus itu sepuluh kelompok sepuluh. |

### Daftar file suku kata (kegiatan Membaca)
Setiap suku kata cukup diucapkan **satu kali dengan jelas**, misalnya *"bo"* saja. Nama file: `suku-` + suku kata, contohnya `suku-bo.mp3` dan `suku-la.mp3`.

Suku kata yang dipakai: `a`, `ba`, `be`, `bek`, `bil`, `bo`, `bu`, `ci`, `cing`, `da`, `di`, `du`, `dur`, `ga`, `gi`, `gung`, `ha`, `i`, `ja`, `jah`, `je`, `ju`, `ka`, `kan`, `ke`, `ki`, `ku`, `la`, `li`, `lin`, `lur`, `ma`, `mah`, `man`, `mang`, `mau`, `mi`, `mo`, `na`, `ne`, `nga`, `num`, `pa`, `pe`, `pel`, `pi`, `re`, `ri`, `ro`, `ru`, `ruk`, `sa`, `sang`, `se`, `si`, `su`, `ta`, `te`, `ti`, `ting`, `to`, `tu`, `wat`, `yung`

Kalau Anda menambah kata baru di `js/activities.js` (bagian `BACA_LEVELS`), tambahkan juga rekaman suku katanya.

## 3. Ubah kalimatnya
Kalimat suara komputer ada di **`js/audio.js`**, pada bagian `letterPhrase` (huruf), `numberPhrase` (angka), dan `PRAISE` (pujian). Anda bisa mengganti kata-katanya, misalnya *"Hebat!"* menjadi *"Mantap, Nak!"*. Kalimat pendek dengan tanda baca (titik dan koma) membuat jeda bicara terdengar lebih alami.
