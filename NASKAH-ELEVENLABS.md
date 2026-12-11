# Naskah Siap Pakai untuk ElevenLabs

## Status
| Blok | Isi | Status |
|---|---|---|
| A | Pujian (12) | ✅ terpasang (`pujian-5` s/d `pujian-16`) |
| B | Penyemangat (9) | ✅ terpasang (`semangat-2` s/d `semangat-10`) |
| C1 | Suku kata 1 (30) | ❌ **perlu dibuat ulang**: terbaca terlalu cepat tanpa jeda, sehingga tidak bisa dipotong |
| C2 | Suku kata 2 (30) | ✅ terpasang |
| D1 + D2 | Kata utuh (43) | ✅ terpasang |
| E | Petunjuk Membaca (6) | ✅ terpasang |

> **Untuk C1:** buat dalam **generate terpisah**, hanya blok C1. Kalau tetap terbaca cepat, ganti setiap tanda jeda dengan tanda titik di baris sendiri, misalnya `bu.` lalu baris `.` lalu `ku.`, atau pakai versi "tanpa tanda jeda".

Salin satu blok, tempel di ElevenLabs, lalu unduh hasilnya **sebagai satu file MP3**. Kirim file itu ke Claude untuk dipotong per kalimat dan dipasang ke game.

**Pengaturan:** gunakan suara yang sama dengan rekaman angka (**Dhea**), supaya semua suara di game terdengar seperti satu orang.

**Aturan naskah:**
- Jangan ubah urutan kalimat. Nama file ditentukan dari urutannya.
- Tanda `<break time="1.5s" />` membuat jeda, supaya potongannya rapi.
  - Kalau tanda itu ikut **dibacakan**, hapus semua tandanya dan pakai versi *tanpa tanda jeda* di bawah setiap blok.
  - Model **Eleven v3** tidak mendukung tanda ini. Untuk model itu, pakai versi tanpa tanda.
- Kalimat boleh diganti, asal **jumlah dan urutannya** diberitahukan ke Claude.

---

## Blok A: Pujian saat anak berhasil (12 kalimat → `pujian-5` s/d `pujian-16`)

Pujian 1–4 sudah ada: *Kamu berhasil, good job!* · *Wah, hebat!* · *Luar biasa! Tos dulu!* · *Hebat sekali!*

**Gaya:** ceria, hangat, dan bersemangat, seperti guru TK yang bangga.

```
Hore, kamu bisa! <break time="1.5s" />
Wah, pintar sekali! <break time="1.5s" />
Mantap! Kamu hebat! <break time="1.5s" />
Keren banget! <break time="1.5s" />
Bagus sekali, terus semangat ya! <break time="1.5s" />
Yeay, benar! <break time="1.5s" />
Pintar! Ayo lanjut lagi! <break time="1.5s" />
Wow, kamu jago! <break time="1.5s" />
Betul sekali! Hebat! <break time="1.5s" />
Asyik, berhasil! <break time="1.5s" />
Kamu rajin sekali, hebat! <break time="1.5s" />
Sempurna! Tepuk tangan dulu!
```

<details><summary>Versi tanpa tanda jeda</summary>

```
Hore, kamu bisa! ...
Wah, pintar sekali! ...
Mantap! Kamu hebat! ...
Keren banget! ...
Bagus sekali, terus semangat ya! ...
Yeay, benar! ...
Pintar! Ayo lanjut lagi! ...
Wow, kamu jago! ...
Betul sekali! Hebat! ...
Asyik, berhasil! ...
Kamu rajin sekali, hebat! ...
Sempurna! Tepuk tangan dulu!
```
</details>

---

## Blok B: Penyemangat saat anak salah (9 kalimat → `semangat-2` s/d `semangat-10`)

Penyemangat 1 sudah ada: *Tidak apa-apa, kamu bisa…*

**Gaya:** lembut, sabar, dan tidak menyalahkan. Nada sedikit naik di akhir supaya terdengar mengajak.

```
Ayo coba lagi, pelan-pelan ya. <break time="1.5s" />
Hampir benar! Coba sekali lagi, yuk. <break time="1.5s" />
Salah itu biasa. Ayo, kita coba lagi! <break time="1.5s" />
Tidak apa-apa, ayo pikirkan lagi. <break time="1.5s" />
Sedikit lagi! Kamu pasti bisa. <break time="1.5s" />
Yuk, lihat lagi baik-baik. <break time="1.5s" />
Belum tepat, tapi kamu sudah berusaha. Hebat! <break time="1.5s" />
Ayo semangat, coba yang lain! <break time="1.5s" />
Pelan-pelan saja, kamu pasti bisa!
```

<details><summary>Versi tanpa tanda jeda</summary>

```
Ayo coba lagi, pelan-pelan ya. ...
Hampir benar! Coba sekali lagi, yuk. ...
Salah itu biasa. Ayo, kita coba lagi! ...
Tidak apa-apa, ayo pikirkan lagi. ...
Sedikit lagi! Kamu pasti bisa. ...
Yuk, lihat lagi baik-baik. ...
Belum tepat, tapi kamu sudah berusaha. Hebat! ...
Ayo semangat, coba yang lain! ...
Pelan-pelan saja, kamu pasti bisa!
```
</details>

---

## Setelah selesai
Kirim file MP3 Blok A dan Blok B ke Claude. Game sudah disiapkan untuk 16 pujian dan 10 penyemangat. File yang belum ada otomatis dilewati.

---

# Kegiatan MEMBACA

Suara Membaca memakai tiga jenis rekaman:
1. **Suku kata** (`suku-…`), dibaca satu per satu: *bo … la*.
2. **Kata utuh** (`kata-…`), diucapkan setelah suku katanya: *bola!*
3. **Kalimat petunjuk** (`baca-…`), perintah dan bantuan di dalam kegiatan.

Suku kata *bo, la, ma, ka* sudah ada. Total yang perlu dibuat: **60 suku kata, 43 kata, dan 6 kalimat**, dibagi menjadi 5 blok.

**Gaya untuk suku kata dan kata:** jelas, pelan, dan datar seperti guru membacakan kartu. Jangan bernada bertanya. Ucapkan *e* sesuai kata aslinya; sebagian besar *e* di sini dibaca seperti pada **"se**patu".

---

## Blok C1: Suku kata bagian 1 (30)
File: `suku-bu` · `suku-ku` · `suku-sa` · `suku-pi` · `suku-da` · `suku-ba` · `suku-ju` · `suku-to` · `suku-ki` · `suku-ta` · `suku-su` · `suku-ro` · `suku-ti` · `suku-na` · `suku-si` · `suku-gi` · `suku-du` · `suku-tu` · `suku-man` · `suku-di` · `suku-kan` · `suku-i` · `suku-ru` · `suku-mah` · `suku-mo` · `suku-bil` · `suku-be` · `suku-bek` · `suku-cing` · `suku-sang`

```
bu. <break time="1s" />
ku. <break time="1s" />
sa. <break time="1s" />
pi. <break time="1s" />
da. <break time="1s" />
ba. <break time="1s" />
ju. <break time="1s" />
to. <break time="1s" />
ki. <break time="1s" />
ta. <break time="1s" />
su. <break time="1s" />
ro. <break time="1s" />
ti. <break time="1s" />
na. <break time="1s" />
si. <break time="1s" />
gi. <break time="1s" />
du. <break time="1s" />
tu. <break time="1s" />
man. <break time="1s" />
di. <break time="1s" />
kan. <break time="1s" />
i. <break time="1s" />
ru. <break time="1s" />
mah. <break time="1s" />
mo. <break time="1s" />
bil. <break time="1s" />
be. <break time="1s" />
bek. <break time="1s" />
cing. <break time="1s" />
sang.
```

<details><summary>Versi tanpa tanda jeda</summary>

```
bu. ...
ku. ...
sa. ...
pi. ...
da. ...
ba. ...
ju. ...
to. ...
ki. ...
ta. ...
su. ...
ro. ...
ti. ...
na. ...
si. ...
gi. ...
du. ...
tu. ...
man. ...
di. ...
kan. ...
i. ...
ru. ...
mah. ...
mo. ...
bil. ...
be. ...
bek. ...
cing. ...
sang.
```
</details>

---

## Blok C2: Suku kata bagian 2 (30)
File: `suku-li` · `suku-lin` · `suku-je` · `suku-ruk` · `suku-nga` · `suku-dur` · `suku-mi` · `suku-num` · `suku-te` · `suku-lur` · `suku-ga` · `suku-jah` · `suku-pa` · `suku-yung` · `suku-a` · `suku-pel` · `suku-ja` · `suku-gung` · `suku-se` · `suku-ne` · `suku-ke` · `suku-ci` · `suku-mang` · `suku-pe` · `suku-ha` · `suku-ri` · `suku-mau` · `suku-wat` · `suku-re` · `suku-ting`

Catatan pengucapan:
- **be** seperti pada *bebek*, **ne** seperti pada *boneka* (e terbuka, seperti "é").
- **te, je, se, ke, pe, re** seperti pada *telur, jeruk, sepatu, kelapa, pesawat, kereta* (e lemah).
- **nga** seperti pada *bunga*, **cing** seperti pada *kucing*.

```
li. <break time="1s" />
lin. <break time="1s" />
je. <break time="1s" />
ruk. <break time="1s" />
nga. <break time="1s" />
dur. <break time="1s" />
mi. <break time="1s" />
num. <break time="1s" />
te. <break time="1s" />
lur. <break time="1s" />
ga. <break time="1s" />
jah. <break time="1s" />
pa. <break time="1s" />
yung. <break time="1s" />
a. <break time="1s" />
pel. <break time="1s" />
ja. <break time="1s" />
gung. <break time="1s" />
se. <break time="1s" />
ne. <break time="1s" />
ke. <break time="1s" />
ci. <break time="1s" />
mang. <break time="1s" />
pe. <break time="1s" />
ha. <break time="1s" />
ri. <break time="1s" />
mau. <break time="1s" />
wat. <break time="1s" />
re. <break time="1s" />
ting.
```

<details><summary>Versi tanpa tanda jeda</summary>

```
li. ...
lin. ...
je. ...
ruk. ...
nga. ...
dur. ...
mi. ...
num. ...
te. ...
lur. ...
ga. ...
jah. ...
pa. ...
yung. ...
a. ...
pel. ...
ja. ...
gung. ...
se. ...
ne. ...
ke. ...
ci. ...
mang. ...
pe. ...
ha. ...
ri. ...
mau. ...
wat. ...
re. ...
ting.
```
</details>

> **Tips:** kalau ada suku kata yang terdengar dieja per huruf (misalnya "be" dibaca *bi-i*), tulis ulang dengan tanda seru (`be!`) atau buat ulang blok itu saja. Beri tahu Claude suku kata mana yang diganti.

---

## Blok D1: Kata utuh bagian 1 (22)
Gaya sedikit ceria, seperti menemukan jawabannya: *"bola!"*

File: `kata-bola` · `kata-buku` · `kata-sapi` · `kata-kuda` · `kata-baju` · `kata-topi` · `kata-kaki` · `kata-mata` · `kata-susu` · `kata-roti` · `kata-nasi` · `kata-gigi` · `kata-madu` · `kata-pita` · `kata-batu` · `kata-mandi` · `kata-makan` · `kata-ikan` · `kata-rumah` · `kata-mobil` · `kata-bebek` · `kata-kucing`

```
bola! <break time="1s" />
buku! <break time="1s" />
sapi! <break time="1s" />
kuda! <break time="1s" />
baju! <break time="1s" />
topi! <break time="1s" />
kaki! <break time="1s" />
mata! <break time="1s" />
susu! <break time="1s" />
roti! <break time="1s" />
nasi! <break time="1s" />
gigi! <break time="1s" />
madu! <break time="1s" />
pita! <break time="1s" />
batu! <break time="1s" />
mandi! <break time="1s" />
makan! <break time="1s" />
ikan! <break time="1s" />
rumah! <break time="1s" />
mobil! <break time="1s" />
bebek! <break time="1s" />
kucing!
```

<details><summary>Versi tanpa tanda jeda</summary>

```
bola! ...
buku! ...
sapi! ...
kuda! ...
baju! ...
topi! ...
kaki! ...
mata! ...
susu! ...
roti! ...
nasi! ...
gigi! ...
madu! ...
pita! ...
batu! ...
mandi! ...
makan! ...
ikan! ...
rumah! ...
mobil! ...
bebek! ...
kucing!
```
</details>

---

## Blok D2: Kata utuh bagian 2 (21)
File: `kata-pisang` · `kata-lilin` · `kata-jeruk` · `kata-bunga` · `kata-tidur` · `kata-minum` · `kata-telur` · `kata-gajah` · `kata-payung` · `kata-apel` · `kata-jagung` · `kata-sepatu` · `kata-boneka` · `kata-kelapa` · `kata-kelinci` · `kata-semangka` · `kata-sepeda` · `kata-harimau` · `kata-pesawat` · `kata-kereta` · `kata-kepiting`

```
pisang! <break time="1s" />
lilin! <break time="1s" />
jeruk! <break time="1s" />
bunga! <break time="1s" />
tidur! <break time="1s" />
minum! <break time="1s" />
telur! <break time="1s" />
gajah! <break time="1s" />
payung! <break time="1s" />
apel! <break time="1s" />
jagung! <break time="1s" />
sepatu! <break time="1s" />
boneka! <break time="1s" />
kelapa! <break time="1s" />
kelinci! <break time="1s" />
semangka! <break time="1s" />
sepeda! <break time="1s" />
harimau! <break time="1s" />
pesawat! <break time="1s" />
kereta! <break time="1s" />
kepiting!
```

<details><summary>Versi tanpa tanda jeda</summary>

```
pisang! ...
lilin! ...
jeruk! ...
bunga! ...
tidur! ...
minum! ...
telur! ...
gajah! ...
payung! ...
apel! ...
jagung! ...
sepatu! ...
boneka! ...
kelapa! ...
kelinci! ...
semangka! ...
sepeda! ...
harimau! ...
pesawat! ...
kereta! ...
kepiting!
```
</details>

---

## Blok E: Kalimat petunjuk Membaca (6)
Gaya ramah dan mengajak. Kalimat 2, 4, dan 5 akan **disambung dengan kata** (misalnya *"Susun kata:" + "bola"*), jadi ucapkan dengan nada menggantung, seolah kalimatnya belum selesai.

| Urutan | File | Kalimat | Kapan diputar |
|---|---|---|---|
| 1 | `baca-ayo` | Ayo baca! Sentuh suku katanya. | Tab Baca dibuka |
| 2 | `baca-susun` | Susun kata: | Tab Susun, lalu disusul katanya |
| 3 | `baca-tebak` | Ayo baca kata ini. Mana gambarnya? | Tab Tebak |
| 4 | `baca-dengar` | Belum tepat. Dengar lagi: | Salah menyusun, lalu disusul katanya |
| 5 | `baca-itu` | Itu gambar… | Salah menebak, lalu disusul nama gambarnya |
| 6 | `baca-coba` | Coba baca lagi, pelan-pelan. | Setelah kalimat 5 |

```
Ayo baca! Sentuh suku katanya. <break time="1.5s" />
Susun kata... <break time="1.5s" />
Ayo baca kata ini. Mana gambarnya? <break time="1.5s" />
Belum tepat. Dengar lagi... <break time="1.5s" />
Itu gambar... <break time="1.5s" />
Coba baca lagi, pelan-pelan.
```

---

## Ringkasan pengiriman
| Blok | Isi | Jumlah |
|---|---|---|
| A | Pujian | 12 |
| B | Penyemangat | 9 |
| C1 + C2 | Suku kata | 60 |
| D1 + D2 | Kata utuh | 43 |
| E | Petunjuk Membaca | 6 |

Kirim satu file MP3 per blok dan sebutkan nama bloknya, misalnya *"ini Blok C1"*. Blok boleh dikirim bertahap. Yang paling terasa dampaknya adalah **C1 + C2**, karena suara komputer paling lemah saat membaca suku kata.
