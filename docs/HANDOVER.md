# Panduan Operasional dan Serah Terima

## A. Untuk Shanda: Mengelola konten di Sanity Studio

### Masuk ke Studio

1. Buka alamat Studio yang diberikan pengembang, dengan format `https://<nama-studio>.sanity.studio`.
2. Masuk memakai akun Sanity milik klien. Jangan membagikan kata sandi atau kode pemulihan lewat dokumen ini.
3. Jika diminta, aktifkan autentikasi dua faktor pada akun.

### Mengubah profil

1. Pilih **Pengaturan Situs**.
2. Ubah nama, peran, tagline, Bio Singkat, atau Bio Lengkap.
3. Bio Singkat dibatasi 160 karakter. Gambar Hero wajib diisi; foto profil dan foto cover-up bersifat opsional.
4. Isi **Alt text** untuk setiap gambar. Teks ini menjelaskan gambar kepada orang yang memakai pembaca layar.
5. Untuk menampilkan Resume / CV, unggah PDF pada **File Resume / CV (PDF)**. Jika file belum dapat diunggah, isi **URL Cadangan Resume / CV** dengan tautan HTTPS. Situs memakai file PDF jika keduanya terisi.
6. Ubah isi kartu ID melalui Nama di Kartu, Peran di Kartu, Angkatan di Kartu, dan URL QR Kartu. URL QR harus memakai HTTPS.
7. Isi Email untuk menampilkan kanal email. Tambahkan tautan sosial berlabel **LinkedIn** dan **Instagram** dengan URL HTTPS. Kanal yang belum dikonfirmasi akan tampil sebagai contoh nonaktif.

### Mengelola riwayat hidup

1. Pilih **Riwayat Hidup**, lalu buat dokumen baru.
2. Pilih salah satu jenis: **Pendidikan**, **Pengalaman Kerja**, **Organisasi**, atau **Pencapaian / Prestasi**.
3. Isi judul, periode, institusi atau organisasi, ringkasan, dan detail yang sesuai. Isi Urutan dengan angka bulat jika ingin mengatur posisi item.
4. Simpan perubahan dengan **Publish**.
5. Untuk menghapus item, buka dokumen yang dimaksud dan pilih **Delete** dari menu dokumen. Penghapusan berlaku langsung, jadi pastikan itemnya benar.

### Mengunggah karya

1. Buat atau periksa **Kategori Karya** terlebih dahulu.
2. Pilih **Karya**, buat dokumen baru, lalu isi judul dan pilih kategori.
3. Unggah Sampul dan isi Alt text. Galeri, tahun, peran, deskripsi, bukti, dan URL Video dapat ditambahkan bila tersedia.
4. URL video harus HTTPS dari YouTube, TikTok, atau Instagram. Media sosial dan URL bukti juga harus memakai skema HTTPS, `mailto:`, atau `tel:`.
5. Tinjau pratinjau dan pilih **Publish**. Karya yang belum diterbitkan tidak tampil di situs.
6. Untuk **Foto Galeri**, buat dokumen Foto Galeri baru, unggah gambar, isi Alt text, dan atur Urutan jika perlu.

### Foto kartu ID dan tali lanyard Opsi B

Kedua gambar ini bersifat opsional. Jika kosong atau gagal dimuat, situs memakai tampilan cadangan.

- **Gambar Kartu**: rasio 54:86, format `.webp` atau `.png`, ukuran maksimal 300 KB.
- **Gambar Tali**: Opsi B, 120 × 4320 piksel, rasio 36:1, format `.webp` atau `.png`, ukuran maksimal 300 KB.

Sebelum mengunggah, periksa dimensi, format, ukuran berkas, dan isi gambar. Ukuran berkas ini adalah panduan kerja, bukan batas unggah otomatis dari Studio.

### Apa arti Publish?

**Publish** menerbitkan versi konten yang dapat dibaca situs. Perubahan yang masih berupa draft belum terlihat oleh pengunjung. Setelah Publish berhasil, beri waktu sekitar **1–2 menit** untuk pembaruan situs, lalu muat ulang halaman.

Jika perubahan belum muncul, pastikan dokumennya sudah dipublikasikan, periksa kembali gambar dan URL, lalu tunggu hingga dua menit sebelum menghubungi pengembang.

## B. Untuk pengembang: Checklist migrasi dan serah terima akun

Lakukan langkah berikut berurutan. Jangan menyimpan kata sandi, token Sanity, kode pemulihan, atau URL rahasia Build Hook di Git maupun dokumen serah terima.

### 1. Siapkan kepemilikan akun klien

- Buat atau pindahkan kepemilikan akun Netlify, Sanity, dan registrar domain kepada klien menggunakan alamat email yang dikendalikan klien.
- Aktifkan 2FA pada semua akun dan simpan kode pemulihan di pengelola kata sandi milik klien.
- Pastikan metode pembayaran dan kontak pemulihan berada di bawah kendali klien.

### 2. Buat proyek Sanity produksi milik klien

- Buat proyek Sanity baru dan dataset `production` dengan akses baca publik, karena situs mengambil konten tanpa token rahasia dari browser.
- Simpan Project ID klien. Project ID bukan token rahasia.
- Ganti Project ID pada `studio/sanity.config.js` dan `studio/sanity.cli.js`, lalu build dan deploy Studio dengan `npm run deploy --prefix studio`.
- Pastikan Studio klien memakai skema yang benar sebelum mengimpor konten.

### 3. Ekspor dan impor dataset

Jalankan perintah dari folder `studio` dengan CLI Sanity yang sudah terpasang. Perintah CLI versi proyek ini memakai subperintah `datasets` (bentuk plural).

```powershell
cd studio
npx sanity datasets export production handover-production.tar.gz --project <PROJECT_ID_SUMBER>
npx sanity datasets import handover-production.tar.gz production --project <PROJECT_ID_KLIEN>
```

Ekspor standar menyertakan dokumen dan aset. Impor ke dataset klien yang kosong agar tidak menimpa konten yang sudah ada. Simpan arsip ekspor di lokasi privat, periksa hasil impor termasuk gambar dan dokumen Pengaturan Situs, lalu hapus salinan kerja setelah backup resmi diserahkan.

### 4. Hubungkan situs ke Netlify dan domain klien

- Hubungkan repositori proyek ke situs Netlify milik klien dan pastikan build memakai konfigurasi `netlify.toml`.
- Atur `VITE_SANITY_PROJECT_ID` dengan Project ID baru di environment variables Netlify. Atur `VITE_SANITY_DATASET=production` bila ingin eksplisit. Variabel ini bukan tempat menyimpan token Sanity.
- Jalankan deploy produksi dan pastikan konten Sanity tampil. Endpoint formulir kontak juga perlu disiapkan terpisah sebelum pengiriman formulir dinyatakan aktif.
- Tambahkan domain klien di Netlify, arahkan DNS di registrar, dan tunggu sertifikat HTTPS aktif.
- Setelah domain final diketahui, perbarui URL kanonis serta nilai Open Graph absolut di `index.html` dengan domain tersebut. Jangan mengarang URL sebelum domain ditetapkan.

### 5. Atur CORS Sanity

- Di pengaturan proyek Sanity, buka **API > CORS origins**.
- Tambahkan origin HTTPS situs produksi, termasuk varian `www` bila memang dipakai. Tambahkan origin Studio jika diperlukan untuk lingkungan yang memanggil API dari browser.
- Aktifkan pengiriman kredensial hanya jika integrasi memang membutuhkannya. Situs publik ini menggunakan konten baca publik.
- Uji situs setelah perubahan dan hapus origin sementara atau staging yang tidak lagi diperlukan.

### 6. Sambungkan Webhook ke Netlify

- Buat **Build hook** di pengaturan build situs Netlify untuk deploy produksi.
- Di Sanity, buat webhook ke URL Build hook tersebut, arahkan ke dataset `production`, dan aktifkan untuk perubahan create, update, serta delete pada dokumen konten yang dipakai situs.
- Jangan menaruh URL Build hook di repositori atau panduan ini. Batasi aksesnya seperti kredensial.
- Uji dengan perubahan konten yang aman, publish, lalu pastikan satu deploy Netlify berhasil dan perubahan tampil di situs.

### 7. Verifikasi dan tutup staging

- Verifikasi akun klien dapat mengakses Netlify, Studio, registrar, dataset, domain, dan pengaturan 2FA.
- Pastikan ekspor backup berhasil, konten dan aset tampil, deploy otomatis berjalan, HTTPS aktif, serta domain dan metadata sosial menunjuk ke alamat produksi.
- Setelah klien menyetujui situs produksi dan tidak ada integrasi yang masih memakai staging, hapus atau nonaktifkan proyek staging pengembang. Jangan menghapusnya sebelum backup dan seluruh pemeriksaan di atas selesai.
