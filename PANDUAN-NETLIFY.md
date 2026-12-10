# Panduan: Upload Jejak Huruf Ceria ke Netlify & Cara Menghasilkan Uang

Panduan ini untuk pemula. Tidak perlu bisa coding dan tidak perlu menginstal apa pun.

---

## BAGIAN A — Persiapan (5 menit)

### 1. Pastikan isi folder lengkap
Folder `jejak-huruf-ceria` harus berisi:

```
jejak-huruf-ceria/
├── index.html              ← halaman utama game
├── privasi.html            ← kebijakan privasi
├── manifest.webmanifest    ← agar bisa dipasang di layar utama HP/tablet
├── sw.js                   ← agar bisa dimainkan offline
├── netlify.toml            ← pengaturan Netlify
├── css/style.css
├── icons/  (3 file .png)
└── js/
    ├── config.js           ← ★ PENGATURAN ANDA (link donasi/jualan)
    ├── letters.js, audio.js, safe-nav.js, game.js, activities.js
```

### 2. Isi pengaturan Anda di `js/config.js`
Buka dengan Notepad (Windows) atau TextEdit (Mac), lalu hapus tanda `//` di depan link yang ingin dipakai dan ganti dengan link Anda. Contoh:

```js
links: [
  { label: '☕ Traktir via Saweria', url: 'https://saweria.co/namaanda' },
  { label: '📄 Paket Lembar Kerja (PDF)', url: 'https://lynk.id/namaanda' }
]
```

Link ini hanya muncul di **Area Orang Tua**, yang dibuka dengan menahan tombol 👨‍👩‍👧 selama 1,5 detik. Jadi anak tidak akan membukanya tanpa sengaja.

### 3. Lengkapi `privasi.html`
Ganti teks `[ISI TANGGAL]`, `[ISI NAMA ANDA / USAHA]`, dan `[ISI EMAIL]`.

---

## BAGIAN B — Upload ke Netlify

### Cara 1: Seret & lepas (paling mudah, ±3 menit)
1. Buka **https://app.netlify.com/signup** dan daftar. Paling mudah dengan akun Google atau GitHub.
2. Setelah masuk, buka **https://app.netlify.com/drop**.
3. **Seret folder `jejak-huruf-ceria`** (folder utuhnya, bukan isinya satu per satu) ke kotak di halaman itu.
4. Tunggu beberapa detik. Netlify memberi alamat seperti `https://nama-acak-123.netlify.app`.
5. Ganti nama alamat: **Site configuration → Change site name**, misalnya `jejakhurufceria`. Hasilnya `https://jejakhurufceria.netlify.app`.
6. Buka alamat itu di HP atau tablet dan coba mainkan.

**Memperbarui game nanti:** buka situs Anda di Netlify → tab **Deploys**, lalu seret folder yang sudah diperbarui ke kotak *"Drag and drop your site output folder here"*.
> Setiap kali memperbarui, ubah juga `CACHE_VERSION` di `sw.js` (misalnya `jhc-v2.0.1`) supaya pemain mendapat versi terbaru.

### Cara 2: Lewat GitHub (otomatis, cocok kalau sering memperbarui)
1. Buat repository baru di GitHub, lalu upload seluruh isi folder.
2. Di Netlify: **Add new site → Import an existing project → GitHub**, lalu pilih repository-nya.
3. Kolom *Build command* dikosongkan. *Publish directory* diisi `.` (sudah diatur di `netlify.toml`).
4. Klik **Deploy**. Setiap kali Anda mengubah file di GitHub, Netlify memperbarui situs sendiri.

### Langkah tambahan yang disarankan
- **Domain sendiri** (lebih dipercaya pembeli), misalnya `jejakhurufceria.com` atau `.my.id`. Beli di registrar domain Indonesia, lalu di Netlify buka **Domain management → Add a domain** dan ikuti petunjuknya. Sertifikat HTTPS (gembok) dipasang otomatis dan gratis.
- **Coba pasang sebagai aplikasi:** di Chrome Android pilih menu ⋮ → *Tambahkan ke layar utama*. Di iPad/iPhone (Safari) pilih tombol Bagikan → *Tambah ke Layar Utama*. Setelah dibuka sekali, game bisa dimainkan **offline**.
- **Batas paket gratis Netlify:** untuk situs statis kecil seperti ini, paket gratis biasanya sudah cukup. Batas pemakaian dan aturan penggunaan komersial bisa berubah, jadi cek halaman harga resmi Netlify (netlify.com/pricing) sebelum promosi besar.

---

## BAGIAN C — Cara Menghasilkan Uang

Jujur dulu: game web yang semua filenya bisa diunduh **tidak bisa dikunci 100%** hanya dengan kode di browser. Jadi strategi yang realistis adalah **gamenya gratis sebagai "etalase"**, dan uang datang dari produk atau layanan di sekitarnya.

### ⭐ Rekomendasi urutan

| # | Cara | Modal | Kenapa cocok |
|---|------|-------|--------------|
| 1 | **Jual paket lembar kerja cetak (PDF)**: tracing huruf & angka, mewarnai benda, kartu kosakata Inggris, kartu coding "unplugged" | Waktu membuat PDF | Orang tua anak 4 tahun memang mencari bahan cetak. Game gratisnya jadi promosi. |
| 2 | **Donasi / dukungan** lewat Saweria atau Trakteer | Gratis | Paling mudah, tinggal isi link di `config.js`. |
| 3 | **Lisensi untuk PAUD/TK/bimbel**: versi berlogo sekolah, tanpa link donasi, ditambah panduan guru | Sedikit kustomisasi | Satu sekolah bisa membayar lebih besar daripada banyak donasi kecil. Hubungi lewat WhatsApp. |
| 4 | **Aplikasi Android berbayar atau "Pro" di Google Play** | Biaya pendaftaran developer Google Play (sekali bayar, sekitar US$25) | Orang tua terbiasa membeli aplikasi di Play Store. Lihat bagian D. |
| 5 | Kelas atau konten media sosial (TikTok, Instagram, YouTube) yang menampilkan anak bermain | Waktu | Mendatangkan pengunjung untuk cara 1–4. |

**Platform jualan produk digital dan donasi yang umum di Indonesia:** Lynk.id, Mayar, Saweria, Trakteer. Untuk pembeli luar negeri ada Gumroad atau Lemon Squeezy. Semuanya menyediakan link yang tinggal ditempel ke `config.js`.

### ⚠️ Soal iklan (Google AdSense, dll.)
**Tidak disarankan di dalam game anak.** Alasannya:
- Konten untuk anak wajib ditandai *child-directed*. Iklannya jadi terbatas (non-personal) dan penghasilannya kecil.
- Anak 4 tahun mudah **tidak sengaja menyentuh iklan**. Klik tidak sengaja melanggar kebijakan jaringan iklan dan bisa membuat akun diblokir.
- Kepercayaan orang tua turun. Padahal "tanpa iklan" adalah nilai jual Anda.

Kalau tetap ingin memasang iklan, pasang **hanya di halaman blog atau artikel untuk orang tua** (misalnya "Tips mengajari anak menulis"), bukan di layar permainan. Sebelum memasang analitik atau iklan, perbarui `privasi.html`.

### Kalau ingin benar-benar menjual akses (berlangganan)
Ini butuh sistem **login dan pembayaran di server**, misalnya Supabase atau Firebase untuk akun, ditambah payment gateway seperti Midtrans, Xendit, atau Mayar. Ini proyek lanjutan. Kerjakan setelah ada bukti orang mau membayar lewat cara 1–3.

---

## BAGIAN D — (Opsional) Menjadikan aplikasi Android di Google Play

1. Pastikan situs sudah online di Netlify (lebih baik dengan domain sendiri).
2. Buka **https://www.pwabuilder.com**, masukkan alamat situs Anda, lalu pilih **Package for stores → Android**. Hasilnya file `.aab` siap upload.
3. Daftar **Google Play Console** (biaya sekali bayar). Akun pribadi baru biasanya **wajib melewati uji tertutup** dengan sejumlah penguji selama beberapa hari sebelum boleh rilis publik. Cek syarat terbaru di Play Console.
4. Karena targetnya anak-anak, isi **Target audience** = di bawah 5 tahun dan ikuti **Families Policy** Google Play: tanpa iklan yang tidak sesuai, tanpa pengumpulan data anak, dan wajib ada kebijakan privasi (pakai link `privasi.html` Anda).
5. Pilih model: **berbayar sekali** (misalnya Rp15.000–Rp35.000), atau **gratis + paket tambahan**.

---

## BAGIAN E — Aturan & etika (penting untuk produk anak)

- Game ini **tidak mengumpulkan data pribadi**. Kemajuan hanya disimpan di perangkat. Pertahankan ini, karena memudahkan kepatuhan pada **UU Pelindungan Data Pribadi (UU 27/2022)** dan aturan perlindungan anak di ruang digital.
- Kalau nanti menambah akun, analitik, atau pembayaran, perbarui `privasi.html` terlebih dahulu dan minta persetujuan **orang tua**, bukan anak.
- Semua tombol yang mengarah ke luar (link donasi/jualan) sudah berada di **Area Orang Tua** dengan tombol tahan 1,5 detik. Jangan memindahkannya ke layar anak.
- Gambar di game memakai **emoji bawaan perangkat**, jadi tampilannya sedikit berbeda di Android, iPhone, dan Windows. Ini aman dipakai. Kalau nanti memakai gambar atau ilustrasi lain, pastikan Anda punya lisensinya untuk penggunaan komersial.
- Catat penghasilan dan laporkan pajak sesuai ketentuan (misalnya sebagai UMKM).

---

## Checklist sebelum promosi
- [ ] `config.js` sudah berisi link Anda
- [ ] `privasi.html` sudah diisi nama, email, dan tanggal
- [ ] Sudah dicoba di HP/tablet Android **dan** iPad/iPhone, termasuk suaranya
- [ ] Sudah dicoba mode offline (pasang ke layar utama, matikan internet, buka lagi)
- [ ] Nama situs atau domain sudah diganti
- [ ] Ada 1 produk berbayar (misalnya PDF lembar kerja) yang siap dijual
