# 🎙️ Daftar Rekaman — Jejak Huruf Ceria

Rekam **sedikit demi sedikit**, tidak perlu sekaligus. Bagian yang belum direkam otomatis memakai suara komputer.
Centang ☐ → ☑ setiap selesai. Urutan di bawah dimulai dari yang **paling terasa manfaatnya**.

## Cara merekam (berlaku untuk semua)
1. Pakai aplikasi perekam di HP, di ruangan sunyi. Jarak HP ke mulut sekitar satu jengkal.
2. Ucapkan dengan **ceria, pelan, dan jelas**, seperti sedang berbicara ke anak.
3. **Satu kalimat = satu file.** Potong jeda kosong di awal dan akhir.
4. Simpan sebagai **MP3** dengan nama file **persis** seperti di daftar (huruf kecil semua, tanpa spasi).
5. Masukkan ke folder **`audio/`** di dalam folder game.
6. Naikkan versi di `sw.js` (misalnya `jhc-v2.2.2` → `jhc-v2.2.3`), lalu upload ulang ke Netlify.

> **Pengaturan di `js/config.js`:**
> - **Tahap 1 (pujian):** tidak perlu diubah. `pujian-1` sampai `pujian-8` sudah terdaftar, dan file yang belum ada dilewati otomatis.
> - **Tahap 2–4 (suku kata, huruf, angka):** sudah aktif (`enabled: true`). Cukup taruh filenya di folder `audio/`.

---

## Tahap 0 — Sapaan pembuka ✅
Diputar saat anak menekan **Ayo Mulai!** di layar pertama.

| ☐ | Nama file | Kalimat |
|---|---|---|
| ☑ | `sapa-halo.mp3` | Halo! Mau main apa hari ini? ✅ |

---

## Tahap 1 — Pujian (4 dari 8 sudah ada)
Diputar secara acak setiap kali anak berhasil. Makin banyak variasinya, makin kecil kemungkinan anak bosan.

| ☐ | Nama file | Kalimat |
|---|---|---|
| ☑ | `pujian-1.mp3` | Kamu berhasil, good job! ✅ |
| ☑ | `pujian-2.mp3` | Wah, hebat! ✅ |
| ☑ | `pujian-3.mp3` | Luar biasa! Tos dulu! ✅ |
| ☑ | `pujian-4.mp3` | Hebat sekali! ✅ |
| ☐ | `pujian-5.mp3` | Hore, kamu bisa! |
| ☐ | `pujian-6.mp3` | Wah, pintar! |
| ☐ | `pujian-7.mp3` | Mantap! Kamu hebat! |
| ☐ | `pujian-8.mp3` | Bagus sekali, terus semangat ya! |

Cukup taruh filenya di folder `audio/`.

---

## Tahap 1b — Penyemangat saat salah (1 dari 4 sudah ada)
Diputar ketika anak menjawab salah, lalu disusul petunjuk dari game. Supaya tidak terdengar berulang-ulang, rekaman ini paling sering diputar **sekali setiap 15 detik**. Ucapkan dengan nada lembut dan tidak menyalahkan.

| ☐ | Nama file | Kalimat |
|---|---|---|
| ☑ | `semangat-1.mp3` | Tidak apa-apa, kamu bisa… ✅ |
| ☐ | `semangat-2.mp3` | Ayo coba lagi, pelan-pelan ya. |
| ☐ | `semangat-3.mp3` | Hampir benar! Coba lagi, yuk. |
| ☐ | `semangat-4.mp3` | Salah itu biasa. Ayo, sekali lagi! |

---

## Tahap 1c — Angka hemat (16 file, ±5 menit) ⭐ memperbaiki suara angka
Dengan 16 potongan ini, **semua angka 0–100** diucapkan dengan suara Anda. Game menyambungnya sendiri, misalnya 37 = *tiga* + *puluh* + *tujuh*, dan 15 = *lima* + *belas*. Kegiatan **Berhitung** juga memakainya saat menghitung bersama.

Ucapkan **satu kata saja per file**, dengan nada datar dan jelas (jangan bertanya, jangan terlalu bersemangat), supaya enak disambung.

| ☐ | Nama file | Ucapkan |
|---|---|---|
| ☐ | `n-angka.mp3` | angka |
| ☐ | `n-nol.mp3` | nol |
| ☐ | `n-satu.mp3` | satu |
| ☐ | `n-dua.mp3` | dua |
| ☐ | `n-tiga.mp3` | tiga |
| ☐ | `n-empat.mp3` | empat |
| ☐ | `n-lima.mp3` | lima |
| ☐ | `n-enam.mp3` | enam |
| ☐ | `n-tujuh.mp3` | tujuh |
| ☐ | `n-delapan.mp3` | delapan |
| ☐ | `n-sembilan.mp3` | sembilan |
| ☐ | `n-sepuluh.mp3` | sepuluh |
| ☐ | `n-sebelas.mp3` | sebelas |
| ☐ | `n-belas.mp3` | belas |
| ☐ | `n-puluh.mp3` | puluh |
| ☐ | `n-seratus.mp3` | seratus |

**Lebih mudah:** rekam semuanya dalam **satu file**, dengan jeda ±1 detik di antara kata, sesuai urutan tabel. Saya yang memotongnya menjadi 16 file.

Setelah semua file ada, pengaturan `numberParts: true` di `js/config.js` dinyalakan (saya yang mengurusnya).

---

## Tahap 2 — Suku kata untuk kegiatan Membaca (64 file, ±20 menit) ⭐ sangat disarankan
Suara komputer paling sering keliru saat mengucapkan suku kata pendek, jadi rekaman di sini paling terasa bedanya.
Ucapkan **suku katanya saja, satu kali**, dengan jelas ("bo", bukan "bo bo bo").

| | | | |
|---|---|---|---|
| ☐ `suku-a.mp3` → **a** | ☐ `suku-ba.mp3` → **ba** | ☐ `suku-be.mp3` → **be** | ☐ `suku-bek.mp3` → **bek** |
| ☐ `suku-bil.mp3` → **bil** | ☑ `suku-bo.mp3` → **bo** ✅ | ☐ `suku-bu.mp3` → **bu** | ☐ `suku-ci.mp3` → **ci** |
| ☐ `suku-cing.mp3` → **cing** | ☐ `suku-da.mp3` → **da** | ☐ `suku-di.mp3` → **di** | ☐ `suku-du.mp3` → **du** |
| ☐ `suku-dur.mp3` → **dur** | ☐ `suku-ga.mp3` → **ga** | ☐ `suku-gi.mp3` → **gi** | ☐ `suku-gung.mp3` → **gung** |
| ☐ `suku-ha.mp3` → **ha** | ☐ `suku-i.mp3` → **i** | ☐ `suku-ja.mp3` → **ja** | ☐ `suku-jah.mp3` → **jah** |
| ☐ `suku-je.mp3` → **je** | ☐ `suku-ju.mp3` → **ju** | ☑ `suku-ka.mp3` → **ka** ✅ | ☐ `suku-kan.mp3` → **kan** |
| ☐ `suku-ke.mp3` → **ke** | ☐ `suku-ki.mp3` → **ki** | ☐ `suku-ku.mp3` → **ku** | ☑ `suku-la.mp3` → **la** ✅ |
| ☐ `suku-li.mp3` → **li** | ☐ `suku-lin.mp3` → **lin** | ☐ `suku-lur.mp3` → **lur** | ☑ `suku-ma.mp3` → **ma** ✅ |
| ☐ `suku-mah.mp3` → **mah** | ☐ `suku-man.mp3` → **man** | ☐ `suku-mang.mp3` → **mang** | ☐ `suku-mau.mp3` → **mau** |
| ☐ `suku-mi.mp3` → **mi** | ☐ `suku-mo.mp3` → **mo** | ☐ `suku-na.mp3` → **na** | ☐ `suku-ne.mp3` → **ne** |
| ☐ `suku-nga.mp3` → **nga** | ☐ `suku-num.mp3` → **num** | ☐ `suku-pa.mp3` → **pa** | ☐ `suku-pe.mp3` → **pe** |
| ☐ `suku-pel.mp3` → **pel** | ☐ `suku-pi.mp3` → **pi** | ☐ `suku-re.mp3` → **re** | ☐ `suku-ri.mp3` → **ri** |
| ☐ `suku-ro.mp3` → **ro** | ☐ `suku-ru.mp3` → **ru** | ☐ `suku-ruk.mp3` → **ruk** | ☐ `suku-sa.mp3` → **sa** |
| ☐ `suku-sang.mp3` → **sang** | ☐ `suku-se.mp3` → **se** | ☐ `suku-si.mp3` → **si** | ☐ `suku-su.mp3` → **su** |
| ☐ `suku-ta.mp3` → **ta** | ☐ `suku-te.mp3` → **te** | ☐ `suku-ti.mp3` → **ti** | ☐ `suku-ting.mp3` → **ting** |
| ☐ `suku-to.mp3` → **to** | ☐ `suku-tu.mp3` → **tu** | ☐ `suku-wat.mp3` → **wat** | ☐ `suku-yung.mp3` → **yung** |

### (Opsional) Rekaman kata utuh
Saat suku kata digabung ("bo… la… **bola!**"), kata utuhnya juga bisa direkam. Nama file: `kata-` + kata, contohnya `kata-bola.mp3`, `kata-makan.mp3`, `kata-sepatu.mp3`. Kata yang belum direkam diucapkan oleh suara komputer.

---

## Tahap 3 — Huruf A–Z (78 file)
Prioritaskan kolom **besar** dan **kecil** dulu. Kolom **gabungan** belakangan.

| Huruf | ☐ besar | ☐ kecil | ☐ gabungan |
|---|---|---|---|
| **Aa** | `huruf-a-besar.mp3`<br>Ini huruf A besar. A, untuk Apel! | `huruf-a-kecil.mp3`<br>Ini huruf a kecil. a, untuk apel! | `huruf-a-gabungan.mp3`<br>Ini huruf A besar, dan a kecil. A, untuk Apel! |
| **Bb** | `huruf-b-besar.mp3`<br>Ini huruf B besar. B, untuk Bola! | `huruf-b-kecil.mp3`<br>Ini huruf b kecil. b, untuk bola! | `huruf-b-gabungan.mp3`<br>Ini huruf B besar, dan b kecil. B, untuk Bola! |
| **Cc** | `huruf-c-besar.mp3`<br>Ini huruf C besar. C, untuk Cicak! | `huruf-c-kecil.mp3`<br>Ini huruf c kecil. c, untuk cicak! | `huruf-c-gabungan.mp3`<br>Ini huruf C besar, dan c kecil. C, untuk Cicak! |
| **Dd** | `huruf-d-besar.mp3`<br>Ini huruf D besar. D, untuk Domba! | `huruf-d-kecil.mp3`<br>Ini huruf d kecil. d, untuk domba! | `huruf-d-gabungan.mp3`<br>Ini huruf D besar, dan d kecil. D, untuk Domba! |
| **Ee** | `huruf-e-besar.mp3`<br>Ini huruf E besar. E, untuk Ember! | `huruf-e-kecil.mp3`<br>Ini huruf e kecil. e, untuk ember! | `huruf-e-gabungan.mp3`<br>Ini huruf E besar, dan e kecil. E, untuk Ember! |
| **Ff** | `huruf-f-besar.mp3`<br>Ini huruf F besar. F, untuk Foto! | `huruf-f-kecil.mp3`<br>Ini huruf f kecil. f, untuk foto! | `huruf-f-gabungan.mp3`<br>Ini huruf F besar, dan f kecil. F, untuk Foto! |
| **Gg** | `huruf-g-besar.mp3`<br>Ini huruf G besar. G, untuk Gajah! | `huruf-g-kecil.mp3`<br>Ini huruf g kecil. g, untuk gajah! | `huruf-g-gabungan.mp3`<br>Ini huruf G besar, dan g kecil. G, untuk Gajah! |
| **Hh** | `huruf-h-besar.mp3`<br>Ini huruf H besar. H, untuk Harimau! | `huruf-h-kecil.mp3`<br>Ini huruf h kecil. h, untuk harimau! | `huruf-h-gabungan.mp3`<br>Ini huruf H besar, dan h kecil. H, untuk Harimau! |
| **Ii** | `huruf-i-besar.mp3`<br>Ini huruf I besar. I, untuk Ikan! | `huruf-i-kecil.mp3`<br>Ini huruf i kecil. i, untuk ikan! | `huruf-i-gabungan.mp3`<br>Ini huruf I besar, dan i kecil. I, untuk Ikan! |
| **Jj** | `huruf-j-besar.mp3`<br>Ini huruf J besar. J, untuk Jeruk! | `huruf-j-kecil.mp3`<br>Ini huruf j kecil. j, untuk jeruk! | `huruf-j-gabungan.mp3`<br>Ini huruf J besar, dan j kecil. J, untuk Jeruk! |
| **Kk** | `huruf-k-besar.mp3`<br>Ini huruf K besar. K, untuk Kucing! | `huruf-k-kecil.mp3`<br>Ini huruf k kecil. k, untuk kucing! | `huruf-k-gabungan.mp3`<br>Ini huruf K besar, dan k kecil. K, untuk Kucing! |
| **Ll** | `huruf-l-besar.mp3`<br>Ini huruf L besar. L, untuk Lampu! | `huruf-l-kecil.mp3`<br>Ini huruf l kecil. l, untuk lampu! | `huruf-l-gabungan.mp3`<br>Ini huruf L besar, dan l kecil. L, untuk Lampu! |
| **Mm** | `huruf-m-besar.mp3`<br>Ini huruf M besar. M, untuk Mobil! | `huruf-m-kecil.mp3`<br>Ini huruf m kecil. m, untuk mobil! | `huruf-m-gabungan.mp3`<br>Ini huruf M besar, dan m kecil. M, untuk Mobil! |
| **Nn** | `huruf-n-besar.mp3`<br>Ini huruf N besar. N, untuk Nanas! | `huruf-n-kecil.mp3`<br>Ini huruf n kecil. n, untuk nanas! | `huruf-n-gabungan.mp3`<br>Ini huruf N besar, dan n kecil. N, untuk Nanas! |
| **Oo** | `huruf-o-besar.mp3`<br>Ini huruf O besar. O, untuk Onta! | `huruf-o-kecil.mp3`<br>Ini huruf o kecil. o, untuk onta! | `huruf-o-gabungan.mp3`<br>Ini huruf O besar, dan o kecil. O, untuk Onta! |
| **Pp** | `huruf-p-besar.mp3`<br>Ini huruf P besar. P, untuk Pisang! | `huruf-p-kecil.mp3`<br>Ini huruf p kecil. p, untuk pisang! | `huruf-p-gabungan.mp3`<br>Ini huruf P besar, dan p kecil. P, untuk Pisang! |
| **Qq** | `huruf-q-besar.mp3`<br>Ini huruf Q besar. Q, untuk Quran! | `huruf-q-kecil.mp3`<br>Ini huruf q kecil. q, untuk quran! | `huruf-q-gabungan.mp3`<br>Ini huruf Q besar, dan q kecil. Q, untuk Quran! |
| **Rr** | `huruf-r-besar.mp3`<br>Ini huruf R besar. R, untuk Rumah! | `huruf-r-kecil.mp3`<br>Ini huruf r kecil. r, untuk rumah! | `huruf-r-gabungan.mp3`<br>Ini huruf R besar, dan r kecil. R, untuk Rumah! |
| **Ss** | `huruf-s-besar.mp3`<br>Ini huruf S besar. S, untuk Sapi! | `huruf-s-kecil.mp3`<br>Ini huruf s kecil. s, untuk sapi! | `huruf-s-gabungan.mp3`<br>Ini huruf S besar, dan s kecil. S, untuk Sapi! |
| **Tt** | `huruf-t-besar.mp3`<br>Ini huruf T besar. T, untuk Topi! | `huruf-t-kecil.mp3`<br>Ini huruf t kecil. t, untuk topi! | `huruf-t-gabungan.mp3`<br>Ini huruf T besar, dan t kecil. T, untuk Topi! |
| **Uu** | `huruf-u-besar.mp3`<br>Ini huruf U besar. U, untuk Ulat! | `huruf-u-kecil.mp3`<br>Ini huruf u kecil. u, untuk ulat! | `huruf-u-gabungan.mp3`<br>Ini huruf U besar, dan u kecil. U, untuk Ulat! |
| **Vv** | `huruf-v-besar.mp3`<br>Ini huruf V besar. V, untuk Vas! | `huruf-v-kecil.mp3`<br>Ini huruf v kecil. v, untuk vas! | `huruf-v-gabungan.mp3`<br>Ini huruf V besar, dan v kecil. V, untuk Vas! |
| **Ww** | `huruf-w-besar.mp3`<br>Ini huruf W besar. W, untuk Wortel! | `huruf-w-kecil.mp3`<br>Ini huruf w kecil. w, untuk wortel! | `huruf-w-gabungan.mp3`<br>Ini huruf W besar, dan w kecil. W, untuk Wortel! |
| **Xx** | `huruf-x-besar.mp3`<br>Ini huruf X besar. X, untuk Xilofon! | `huruf-x-kecil.mp3`<br>Ini huruf x kecil. x, untuk xilofon! | `huruf-x-gabungan.mp3`<br>Ini huruf X besar, dan x kecil. X, untuk Xilofon! |
| **Yy** | `huruf-y-besar.mp3`<br>Ini huruf Y besar. Y, untuk Yoyo! | `huruf-y-kecil.mp3`<br>Ini huruf y kecil. y, untuk yoyo! | `huruf-y-gabungan.mp3`<br>Ini huruf Y besar, dan y kecil. Y, untuk Yoyo! |
| **Zz** | `huruf-z-besar.mp3`<br>Ini huruf Z besar. Z, untuk Zebra! | `huruf-z-kecil.mp3`<br>Ini huruf z kecil. z, untuk zebra! | `huruf-z-gabungan.mp3`<br>Ini huruf Z besar, dan z kecil. Z, untuk Zebra! |

> Ucapkan huruf sebagai **nama huruf**: A = "a", B = "be", C = "ce", F = "ef", H = "ha", Q = "ki", V = "fe", W = "we", X = "eks", Y = "ye", Z = "zet".

---

## Tahap 4 — Angka (101 file)
Mulai dari **0–20**, karena paling sering dimainkan anak usia 4 tahun.

| ☐ | Nama file | Kalimat |
|---|---|---|
| ☐ | `angka-0.mp3` | Angka nol. Nol artinya kosong, seperti piring kosong. |
| ☐ | `angka-1.mp3` | Angka satu. Ada satu apel. |
| ☐ | `angka-2.mp3` | Angka dua. Ada dua anak ayam. |
| ☐ | `angka-3.mp3` | Angka tiga. Ada tiga balon. |
| ☐ | `angka-4.mp3` | Angka empat. Ada empat mobil. |
| ☐ | `angka-5.mp3` | Angka lima. Ada lima bintang. |
| ☐ | `angka-6.mp3` | Angka enam. Ada enam ikan. |
| ☐ | `angka-7.mp3` | Angka tujuh. Ada tujuh bunga. |
| ☐ | `angka-8.mp3` | Angka delapan. Ada delapan stroberi. |
| ☐ | `angka-9.mp3` | Angka sembilan. Ada sembilan kupu-kupu. |
| ☐ | `angka-10.mp3` | Angka sepuluh. Ada sepuluh kue. |
| ☐ | `angka-11.mp3` | Angka sebelas. Sepuluh, ditambah satu. |
| ☐ | `angka-12.mp3` | Angka dua belas. Sepuluh, ditambah dua. |
| ☐ | `angka-13.mp3` | Angka tiga belas. Sepuluh, ditambah tiga. |
| ☐ | `angka-14.mp3` | Angka empat belas. Sepuluh, ditambah empat. |
| ☐ | `angka-15.mp3` | Angka lima belas. Sepuluh, ditambah lima. |
| ☐ | `angka-16.mp3` | Angka enam belas. Sepuluh, ditambah enam. |
| ☐ | `angka-17.mp3` | Angka tujuh belas. Sepuluh, ditambah tujuh. |
| ☐ | `angka-18.mp3` | Angka delapan belas. Sepuluh, ditambah delapan. |
| ☐ | `angka-19.mp3` | Angka sembilan belas. Sepuluh, ditambah sembilan. |
| ☐ | `angka-20.mp3` | Angka dua puluh. Ada dua kelompok sepuluh. |
| | | ***— 21 sampai 100: rekam belakangan —*** |
| ☐ | `angka-21.mp3` | Angka dua puluh satu. Dua puluh, ditambah satu. |
| ☐ | `angka-22.mp3` | Angka dua puluh dua. Dua puluh, ditambah dua. |
| ☐ | `angka-23.mp3` | Angka dua puluh tiga. Dua puluh, ditambah tiga. |
| ☐ | `angka-24.mp3` | Angka dua puluh empat. Dua puluh, ditambah empat. |
| ☐ | `angka-25.mp3` | Angka dua puluh lima. Dua puluh, ditambah lima. |
| ☐ | `angka-26.mp3` | Angka dua puluh enam. Dua puluh, ditambah enam. |
| ☐ | `angka-27.mp3` | Angka dua puluh tujuh. Dua puluh, ditambah tujuh. |
| ☐ | `angka-28.mp3` | Angka dua puluh delapan. Dua puluh, ditambah delapan. |
| ☐ | `angka-29.mp3` | Angka dua puluh sembilan. Dua puluh, ditambah sembilan. |
| ☐ | `angka-30.mp3` | Angka tiga puluh. Ada tiga kelompok sepuluh. |
| ☐ | `angka-31.mp3` | Angka tiga puluh satu. Tiga puluh, ditambah satu. |
| ☐ | `angka-32.mp3` | Angka tiga puluh dua. Tiga puluh, ditambah dua. |
| ☐ | `angka-33.mp3` | Angka tiga puluh tiga. Tiga puluh, ditambah tiga. |
| ☐ | `angka-34.mp3` | Angka tiga puluh empat. Tiga puluh, ditambah empat. |
| ☐ | `angka-35.mp3` | Angka tiga puluh lima. Tiga puluh, ditambah lima. |
| ☐ | `angka-36.mp3` | Angka tiga puluh enam. Tiga puluh, ditambah enam. |
| ☐ | `angka-37.mp3` | Angka tiga puluh tujuh. Tiga puluh, ditambah tujuh. |
| ☐ | `angka-38.mp3` | Angka tiga puluh delapan. Tiga puluh, ditambah delapan. |
| ☐ | `angka-39.mp3` | Angka tiga puluh sembilan. Tiga puluh, ditambah sembilan. |
| ☐ | `angka-40.mp3` | Angka empat puluh. Ada empat kelompok sepuluh. |
| ☐ | `angka-41.mp3` | Angka empat puluh satu. Empat puluh, ditambah satu. |
| ☐ | `angka-42.mp3` | Angka empat puluh dua. Empat puluh, ditambah dua. |
| ☐ | `angka-43.mp3` | Angka empat puluh tiga. Empat puluh, ditambah tiga. |
| ☐ | `angka-44.mp3` | Angka empat puluh empat. Empat puluh, ditambah empat. |
| ☐ | `angka-45.mp3` | Angka empat puluh lima. Empat puluh, ditambah lima. |
| ☐ | `angka-46.mp3` | Angka empat puluh enam. Empat puluh, ditambah enam. |
| ☐ | `angka-47.mp3` | Angka empat puluh tujuh. Empat puluh, ditambah tujuh. |
| ☐ | `angka-48.mp3` | Angka empat puluh delapan. Empat puluh, ditambah delapan. |
| ☐ | `angka-49.mp3` | Angka empat puluh sembilan. Empat puluh, ditambah sembilan. |
| ☐ | `angka-50.mp3` | Angka lima puluh. Ada lima kelompok sepuluh. |
| ☐ | `angka-51.mp3` | Angka lima puluh satu. Lima puluh, ditambah satu. |
| ☐ | `angka-52.mp3` | Angka lima puluh dua. Lima puluh, ditambah dua. |
| ☐ | `angka-53.mp3` | Angka lima puluh tiga. Lima puluh, ditambah tiga. |
| ☐ | `angka-54.mp3` | Angka lima puluh empat. Lima puluh, ditambah empat. |
| ☐ | `angka-55.mp3` | Angka lima puluh lima. Lima puluh, ditambah lima. |
| ☐ | `angka-56.mp3` | Angka lima puluh enam. Lima puluh, ditambah enam. |
| ☐ | `angka-57.mp3` | Angka lima puluh tujuh. Lima puluh, ditambah tujuh. |
| ☐ | `angka-58.mp3` | Angka lima puluh delapan. Lima puluh, ditambah delapan. |
| ☐ | `angka-59.mp3` | Angka lima puluh sembilan. Lima puluh, ditambah sembilan. |
| ☐ | `angka-60.mp3` | Angka enam puluh. Ada enam kelompok sepuluh. |
| ☐ | `angka-61.mp3` | Angka enam puluh satu. Enam puluh, ditambah satu. |
| ☐ | `angka-62.mp3` | Angka enam puluh dua. Enam puluh, ditambah dua. |
| ☐ | `angka-63.mp3` | Angka enam puluh tiga. Enam puluh, ditambah tiga. |
| ☐ | `angka-64.mp3` | Angka enam puluh empat. Enam puluh, ditambah empat. |
| ☐ | `angka-65.mp3` | Angka enam puluh lima. Enam puluh, ditambah lima. |
| ☐ | `angka-66.mp3` | Angka enam puluh enam. Enam puluh, ditambah enam. |
| ☐ | `angka-67.mp3` | Angka enam puluh tujuh. Enam puluh, ditambah tujuh. |
| ☐ | `angka-68.mp3` | Angka enam puluh delapan. Enam puluh, ditambah delapan. |
| ☐ | `angka-69.mp3` | Angka enam puluh sembilan. Enam puluh, ditambah sembilan. |
| ☐ | `angka-70.mp3` | Angka tujuh puluh. Ada tujuh kelompok sepuluh. |
| ☐ | `angka-71.mp3` | Angka tujuh puluh satu. Tujuh puluh, ditambah satu. |
| ☐ | `angka-72.mp3` | Angka tujuh puluh dua. Tujuh puluh, ditambah dua. |
| ☐ | `angka-73.mp3` | Angka tujuh puluh tiga. Tujuh puluh, ditambah tiga. |
| ☐ | `angka-74.mp3` | Angka tujuh puluh empat. Tujuh puluh, ditambah empat. |
| ☐ | `angka-75.mp3` | Angka tujuh puluh lima. Tujuh puluh, ditambah lima. |
| ☐ | `angka-76.mp3` | Angka tujuh puluh enam. Tujuh puluh, ditambah enam. |
| ☐ | `angka-77.mp3` | Angka tujuh puluh tujuh. Tujuh puluh, ditambah tujuh. |
| ☐ | `angka-78.mp3` | Angka tujuh puluh delapan. Tujuh puluh, ditambah delapan. |
| ☐ | `angka-79.mp3` | Angka tujuh puluh sembilan. Tujuh puluh, ditambah sembilan. |
| ☐ | `angka-80.mp3` | Angka delapan puluh. Ada delapan kelompok sepuluh. |
| ☐ | `angka-81.mp3` | Angka delapan puluh satu. Delapan puluh, ditambah satu. |
| ☐ | `angka-82.mp3` | Angka delapan puluh dua. Delapan puluh, ditambah dua. |
| ☐ | `angka-83.mp3` | Angka delapan puluh tiga. Delapan puluh, ditambah tiga. |
| ☐ | `angka-84.mp3` | Angka delapan puluh empat. Delapan puluh, ditambah empat. |
| ☐ | `angka-85.mp3` | Angka delapan puluh lima. Delapan puluh, ditambah lima. |
| ☐ | `angka-86.mp3` | Angka delapan puluh enam. Delapan puluh, ditambah enam. |
| ☐ | `angka-87.mp3` | Angka delapan puluh tujuh. Delapan puluh, ditambah tujuh. |
| ☐ | `angka-88.mp3` | Angka delapan puluh delapan. Delapan puluh, ditambah delapan. |
| ☐ | `angka-89.mp3` | Angka delapan puluh sembilan. Delapan puluh, ditambah sembilan. |
| ☐ | `angka-90.mp3` | Angka sembilan puluh. Ada sembilan kelompok sepuluh. |
| ☐ | `angka-91.mp3` | Angka sembilan puluh satu. Sembilan puluh, ditambah satu. |
| ☐ | `angka-92.mp3` | Angka sembilan puluh dua. Sembilan puluh, ditambah dua. |
| ☐ | `angka-93.mp3` | Angka sembilan puluh tiga. Sembilan puluh, ditambah tiga. |
| ☐ | `angka-94.mp3` | Angka sembilan puluh empat. Sembilan puluh, ditambah empat. |
| ☐ | `angka-95.mp3` | Angka sembilan puluh lima. Sembilan puluh, ditambah lima. |
| ☐ | `angka-96.mp3` | Angka sembilan puluh enam. Sembilan puluh, ditambah enam. |
| ☐ | `angka-97.mp3` | Angka sembilan puluh tujuh. Sembilan puluh, ditambah tujuh. |
| ☐ | `angka-98.mp3` | Angka sembilan puluh delapan. Sembilan puluh, ditambah delapan. |
| ☐ | `angka-99.mp3` | Angka sembilan puluh sembilan. Sembilan puluh, ditambah sembilan. |
| ☐ | `angka-100.mp3` | Angka seratus! Seratus itu sepuluh kelompok sepuluh. |

---

## Ringkasan
| Tahap | Jumlah file | Perkiraan waktu | Dampak |
|---|---|---|---|
| 1. Pujian | 4 | 5 menit | ⭐⭐⭐ Didengar paling sering |
| 1c. Angka hemat | 16 (atau 1 file berjeda) | 5 menit | ⭐⭐⭐ Semua angka 0–100 jadi suara Anda |
| 2. Suku kata | 64 | 20 menit | ⭐⭐⭐ Suara komputer paling lemah di sini |
| 3. Huruf | 78 | 45 menit | ⭐⭐ |
| 4. Angka 0–20 / 21–100 | 21 / 80 | 15 / 45 menit | ⭐⭐ / ⭐ |
