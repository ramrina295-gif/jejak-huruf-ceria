# Naskah Siap Pakai untuk ElevenLabs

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
Kirim dua file MP3 ini ke Claude: **Blok A** (pujian) dan **Blok B** (penyemangat). Game sudah disiapkan untuk 16 pujian dan 10 penyemangat. File yang belum ada otomatis dilewati.
