# PRD & Strategi Pengerjaan: Landing Page Portofolio Aulia Shanda

Status: **Disetujui Angga; palet dan preview menunggu Shanda** · Disusun 1 Desember 2026 · Pemilik keputusan: Angga (pengembang) dan Shanda (klien)

Legenda: **\[Putusan\]** = diputuskan Angga di percakapan. **\[Saran\]** = usulan perencana, belum disetujui. **\[Tunggu Shanda\]** = menunggu jawaban klien.

**Pembaruan 1 Desember 2026:** semua butir \[Saran\] dari versi pertama disetujui Angga dan kini berstatus \[Putusan\]. Palet Twilight Pink & Blue dari referensi klien diterima (bagian 8, lengkap dengan uji kontras). Ditambahkan bagian 13.5 tentang preview kasar untuk Shanda.

## 1. Ringkasan dan Alasan

Landing page satu halaman untuk Aulia Shanda (Ilmu Komunikasi, UPN "Veteran" Jawa Timur, angkatan 2024) yang menyajikan profil dan karyanya secara rapi dan terstruktur, dengan kontak yang mudah ditemukan calon klien atau pihak yang ingin mengajak kerja sama. Efek gerak pembuka dipakai untuk memberi kesan profesional dan berkelas, mengikuti dua referensi klien (alfari.my.id dan portofolio Eka Wahyu).

Pengunjung utama: calon klien, panitia acara, dan pemberi magang. Tindakan yang diharapkan: melihat karya, lalu menghubungi Shanda.

Konteks penting: Shanda tidak punya latar belakang IT. Situs harus bisa ia kelola sendiri lewat CMS, aman untuk jangka panjang, dan nyaris tanpa biaya bulanan.

## 2. Sasaran, Bukan Sasaran, dan Anti-Sasaran

**Sasaran**

- Karya tersaji per kategori dan mudah dijelajahi dalam kurang dari 3 klik.
- Kontak terlihat di nav, di akhir halaman, dan terhubung ke minimal 3 kanal.
- Gerak terasa halus dan bermakna, bukan pamer teknis.
- Shanda bisa menambah atau mengubah konten tanpa menyentuh kode.
- Ganti palet warna cukup dengan mengubah satu file.

**Bukan sasaran (versi 1)**

- Blog, e-commerce, login pengunjung, multi-bahasa, mode gelap/terang otomatis, suara latar, lanyard 3D penuh.
- Warna atau tata letak yang bisa diubah dari CMS.

**Anti-sasaran (dianggap gagal walau secara teknis jalan)**

- Animasi indah tetapi halaman lambat atau patah-patah di HP kelas menengah.
- Pengunjung tersesat dan tidak menemukan karya atau kontak.
- Situs rusak atau dibajak karena celah keamanan, atau terkunci pada biaya yang tidak dipahami klien.
- Satu revisi warna menuntut membongkar banyak file.

## 3. Keputusan yang Sudah Dikunci

| Hal | Keputusan | Asal |
| --- | --- | --- |
| Pendekatan | React + Vite, GSAP/ScrollTrigger, Lenis, lanyard 2D berfisika (bukan 3D) | \[Putusan\] Angga (pendekatan B) |
| CMS | Sanity (paket Free), warna tidak dapat diubah dari CMS | \[Putusan\] |
| Hosting | Netlify Free; cadangan Cloudflare Pages setelah syaratnya dicek ke sumber resmi | \[Putusan\] |
| Domain | Dibeli, didaftarkan atas nama Shanda | \[Putusan\] |
| Warna | Palet Twilight Pink & Blue (mode gelap) dari referensi klien; tanpa warna hardcode; satu file token; preset tema disiapkan | \[Putusan\] Angga; palet diminta klien |
| Urutan section | Lihat bagian 4 | \[Putusan\] |
| Preview kasar | Angga membuatnya sendiri; PRD hanya menyusun, membimbing, dan menyarankan (bagian 13.5) | \[Putusan\] |

Catatan hosting: Vercel Hobby dan GitHub Pages tidak dipakai karena dibatasi untuk penggunaan non-komersial. Netlify Free mengizinkan proyek komersial menurut sumber resminya, dengan kuota 300 kredit per bulan dan situs dijeda bila kredit habis.

## 4. Struktur Halaman

| No | Section | Isi | Interaksi utama |
| --- | --- | --- | --- |
| 1 | Pembuka dan Hero | Bingkai, tulisan sambutan, nama, peran, CTA, kartu lanyard | Border zoom-out lalu sambutan; lanyard |
| 2 | Profil | Bio, foto, ringkasan fokus | Cover-up mengikuti kursor |
| 3 | Roadmap | Pendidikan dan pengalaman | Roadmap yang bisa di-scroll |
| 4 | Karya | Tiga folder kategori dan detail per kategori | Folder lalu scroll ke detail |
| 5 | Galeri | Foto kegiatan | Foto zoom lalu menghilang saat scroll |
| 6 | Kontak | Kanal kontak, tombol salin email, formulir | Mikro-interaksi tombol |

Nav: pil melayang di atas (Beranda, Profil, Karya, Kontak) dengan penanda aktif mengikuti scroll, ada tombol "Hubungi" tetap terlihat.

&#91;Putusan\] Roadmap saya hitung bagian dari kelompok profil sehingga Karya tetap muncul tepat setelah profil, sesuai permintaan klien.

## 5. Spesifikasi Interaksi

Semua animasi memakai hanya `transform` dan `opacity` agar ringan. Durasi dan easing di bawah adalah titik awal yang boleh disetel saat implementasi.

### 5.1 Border zoom-out lalu "Welcome to my portfolio"

- **Perilaku:** bingkai (border) di tepi layar membesar keluar layar saat scroll, lalu tulisan sambutan muncul dan mengisi tempat itu.
- **Teknik:** hero di-pin dengan ScrollTrigger `scrub`; bingkai `scale` 1 ke 3 sambil `opacity` 1 ke 0; sambutan `opacity` dan `y` masuk di separuh akhir.
- **Panjang scroll:** sekitar 120vh. **Easing:** `power2.inOut`.
- **Mobile:** sama, panjang scroll dikurangi sekitar 80vh.
- **Reduced motion:** tanpa pin, tanpa scrub; hero statis langsung terlihat.
- **Biaya/risiko:** rendah.

### 5.2 Lanyard yang bisa ditarik seperti karet

- **Perilaku:** kartu identitas Shanda menggantung dari tali; bisa ditarik ke segala arah, memantul, lalu menggantung diam.
- **Teknik:** Matter.js (atau verlet sederhana): rantai 6 sampai 8 segmen dengan constraint dan damping; kartu adalah elemen DOM yang posisinya mengikuti benda fisika terakhir lewat `transform`. Simulasi berjalan di `requestAnimationFrame` hanya saat terlihat (IntersectionObserver) dan berhenti saat diam.
- **Muat:** dengan `import()` dinamis setelah render pertama (pola yang sama dengan referensi Alfari), jadi tidak memperlambat awal.
- **Sentuhan:** drag hanya di kartu (`touch-action: none` pada kartu), sehingga scroll halaman tidak terganggu.
- **Konten kartu:** nama, peran, foto kecil, QR menuju bagian kontak (data dari CMS).
- **Reduced motion / gagal muat:** kartu statis tergantung diam.
- **Biaya/risiko:** tertinggi. Dikerjakan paling akhir dan terisolasi di satu komponen. Peningkatan ke 3D adalah fase lanjutan opsional.

### 5.3 Cover-up profil mengikuti kursor

&#91;Putusan\] Saya menafsirkan ini seperti foto "Spiderman" di referensi Alfari: dua lapis foto, lapisan atas hanya terlihat di dalam lingkaran lembut yang mengikuti kursor.

- **Teknik:** dua `img` bertumpuk; lapisan atas memakai `mask-image: radial-gradient(...)` dengan posisi dari CSS variable `--x` dan `--y`, diperbarui dengan `gsap.quickTo` supaya bergerak halus. Sertakan prefiks `-webkit-mask-image` untuk Safari.
- **Mobile (tanpa kursor):** lingkaran bergerak pelan otomatis atau mengikuti sentuhan seret; bila ragu, tampilkan statis.
- **Butuh dari Shanda:** foto profil dan satu foto/ilustrasi pasangan yang menjadi lapisan atas. **\[Tunggu Shanda\]**
- **Biaya/risiko:** rendah sampai sedang.

### 5.4 Roadmap yang bisa di-scroll

- **Perilaku:** dua kolom (Pendidikan dan Pengalaman). Panel punya tinggi tetap dan isinya bisa digulir; item aktif tampil terang dan item lain meredup, ada nomor dan garis vertikal.
- **Teknik:** panel `overflow-y: auto` dengan `scroll-snap-type: y proximity`, pudar di atas dan bawah memakai `mask-image`; item aktif ditentukan IntersectionObserver.
- **Aksesibilitas:** panel bisa difokuskan dan digulir dengan keyboard.
- **Data:** dari CMS (lihat bagian 7). **Biaya/risiko:** rendah.

### 5.5 Folder lalu scroll ke detail

- **Perilaku:** tiga folder bergaya kaca (Desain Visual, Video Konten, Keahlian dan Bukti), masing-masing menampilkan jumlah dan tumpukan pratinjau yang mengipas saat disorot. Klik atau ketuk memilih kategori dan halaman menggulir halus ke detailnya dengan tab yang sesuai sudah aktif.
- **Teknik:** CSS transform untuk kipasan; `lenis.scrollTo` ke jangkar; state tab di React. Hash URL sederhana (misalnya `#karya-video`) agar tautan bisa dibagikan.
- **Perangkat sentuh:** ketuk langsung membuka; tanpa bergantung pada hover.
- **Biaya/risiko:** rendah sampai sedang.

### 5.6 Foto yang zoom lalu hilang saat scroll

- **Perilaku:** foto kegiatan tersebar dengan sedikit rotasi; saat scroll, foto membesar lalu memudar bergantian.
- **Teknik:** ScrollTrigger `scrub` dengan `scale` dan `opacity`; gambar berukuran tetap dan dimuat lewat CDN Sanity dengan lebar terukur.
- **Mobile:** jumlah foto dikurangi (sekitar 5 dari 9).
- **Biaya/risiko:** sedang (berat di gambar). Anggaran: tiap gambar di bawah 150 KB.

### 5.7 Pola umum

- Smooth scroll Lenis disinkronkan dengan ScrollTrigger (satu loop `requestAnimationFrame`).
- Preloader minimal: hanya bila perlu memuat aset hero. Tidak ada layar loading panjang.
- Semua animasi scrub dimatikan bila `prefers-reduced-motion: reduce`.

## 6. Section Karya

- **Tiga kategori awal:** Desain Visual, Video Konten, Keahlian dan Bukti. Daftar final menunggu Shanda. **\[Tunggu Shanda\]**
- **Detail:** tab per kategori; grid kartu; klik kartu membuka lightbox dengan judul, tahun, peran, deskripsi singkat, dan hasil atau bukti.
- **Desain Visual:** gambar (galeri di lightbox).
- **Video Konten:** tautan YouTube, TikTok, atau Instagram. Video tidak diunggah ke situs. Tampilkan sampul dengan tombol putar (facade); pemutar baru dimuat saat diklik. Bila platform sulit disematkan, tampilkan sampul dan tombol buka di platform asal.
- **Keahlian dan Bukti:** setiap keahlian punya satu atau lebih bukti (gambar, tautan, atau angka hasil, misalnya "jangkauan naik 40 persen").
- **Batas:** maksimal 12 karya per kategori di halaman (sisanya lewat tombol "lihat semua" bila perlu kelak).
- **Keadaan khusus:** kategori kosong menampilkan teks "Segera hadir"; gambar gagal memuat menampilkan kotak latar token; judul yang panjang dipotong dua baris.

## 7. Model Konten (Sanity)

| Dokumen | Bidang utama | Aturan validasi |
| --- | --- | --- |
| `siteSettings` | nama, peran, tagline, bio pendek, bio panjang, email, tautan sosial, foto profil, foto lapisan cover-up, data kartu lanyard, gambar OG | teks tanpa HTML; bio pendek maksimal 160 karakter |
| `experience` / `education` | jenis, institusi, peran, mulai, selesai, tag, logo, urutan | tahun valid; urutan unik |
| `workCategory` | judul, slug, deskripsi, urutan | slug huruf kecil dan tanda hubung |
| `work` | judul, kategori (referensi), tahun, deskripsi, sampul, gambar\[\], tautan video, bukti (keterangan, angka, gambar, tautan) | alt text wajib; ukuran gambar maksimal 2 MB; tautan video hanya dari daftar domain tepercaya |
| `galleryPhoto` | gambar, alt, urutan | alt wajib |

Tidak ada rich text: semua teks polos dengan jeda baris. Dengan begitu tidak ada HTML yang perlu disanitasi.

&#91;Putusan\] Data diambil saat build; setiap publikasi di Sanity memicu webhook ke Netlify build hook. Setiap build memakai kredit Netlify (angka pastinya belum saya cek), jadi Shanda diminta menyunting beberapa hal sekaligus sebelum publikasi. Alternatif bila kredit terasa boros: ambil data saat runtime dari CDN Sanity (dataset publik, tanpa token).

Studio Sanity di-host di alamat `*.sanity.studio` (gratis), terpisah dari situs. Shanda memberi login dengan akun Google dan peran editor; Angga admin.

## 8. Token Desain dan Warna

Satu file: `src/styles/tokens.css`. Dua lapis:

1. **Palet mentah:** `--navy-900`, `--yellow-400`, dan seterusnya.
2. **Token semantik** (yang dipakai komponen): `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-accent-contrast`, `--color-border`, `--color-overlay`.

Aturan wajib:

- Dilarang memakai hex atau `rgb()` di luar `tokens.css`. Ditegakkan dengan aturan lint dan dicek sebelum tiap commit.
- Kode JS (GSAP, kanvas lanyard) membaca warna dengan `getComputedStyle`, tidak menuliskan warna.
- SVG dan ikon memakai `currentColor` atau `var(--...)`.
- Bayangan, gradien, dan overlay juga lewat token.
- Pasangan teks dan latar diperiksa untuk kontras minimal 4,5:1 (WCAG AA) setiap palet baru.
- Preset tema: satu blok `[data-theme="nama"]` per tema; warna tidak dapat diubah dari CMS.

**Palet resmi: Twilight Pink & Blue (mode gelap)**, diambil dari berkas referensi klien. Shanda menegaskannya lewat preview kasar. **\[Tunggu Shanda: konfirmasi akhir\]** Palet ini menggantikan palet sementara versi pertama (terang, navy dan kuning), jadi tidak boleh ada token terang yang tersisa.

| Token semantik (dipakai komponen) | Palet mentah | Hex | Dipakai untuk |
| --- | --- | --- | --- |
| `--color-bg` | `--bg-dark` | #18111E | Latar paling gelap (tepi dan bawah) |
| `--color-surface` | `--bg-surface` | #2E1C2B | Permukaan atas sampai tengah halaman |
| `--color-glass` | `--glass-bg` | #492E44, opasitas 35% | Navbar, tombol pil, kartu kaca |
| `--color-glass-border` | `--glass-border` | #F3A2BE, opasitas 30% | Garis tepi kaca |
| `--color-accent` | `--accent-pink-soft` | #F3A2BE | Lengkung dekoratif, glow, tombol terisi |
| `--color-accent-strong` | `--accent-pink-bold` | #D66D9B | Sorotan judul, garis tepi, tombol aktif |
| `--color-glow` | `--accent-blue-glow` | #2B58A8 | Pendar horizon (dekoratif saja) |
| `--color-accent-2` | `--accent-blue-soft` | #8EB8E5 | Aksen biru lembut |
| `--color-text` | `--text-primary` | #FFFFFF | Judul, ikon, teks tombol kaca |
| `--color-text-muted` | `--text-secondary` | #D8C8D4 | Paragraf deskripsi |
| `--color-on-accent` | (baru) | #18111E | Teks di atas tombol pink terisi |

Untuk warna transparan, simpan salurannya agar opasitas bisa diatur tanpa mengulang hex, misalnya `--glass-rgb: 73 46 68;` lalu pakai `rgb(var(--glass-rgb) / 0.35)`.

**Hasil uji kontras** (dihitung dari nilai hex; syarat 4,5:1 untuk teks biasa, 3:1 untuk teks besar):

| Pasangan | Rasio | Hasil |
| --- | --- | --- |
| Putih di atas #18111E | 18,5:1 | Lulus |
| Putih di atas #2E1C2B | 15,9:1 | Lulus |
| #D8C8D4 di atas #18111E | 11,5:1 | Lulus |
| #D8C8D4 di atas #492E44 (kaca) | 7,5:1 | Lulus |
| #F3A2BE di atas #18111E | 9,4:1 | Lulus |
| #D66D9B di atas #18111E | 5,7:1 | Lulus |
| #D66D9B di atas #2E1C2B | 5,0:1 | Lulus |
| Putih di atas #D66D9B | 3,2:1 | Gagal untuk teks kecil; hanya teks besar |
| Putih di atas #F3A2BE | 2,0:1 | Gagal |
| #18111E di atas #D66D9B | 5,7:1 | Lulus, pakai `--color-on-accent` |
| #18111E di atas #F3A2BE | 9,4:1 | Lulus, pakai `--color-on-accent` |
| #2B58A8 di atas #18111E | 2,7:1 | Gagal; jangan dipakai untuk teks |

Sumber warna dan rasio: berkas referensi klien dan perhitungan Angga/perencana; angka kaca dihitung pada warna padat, jadi teks di atas kaca yang transparan di atas gambar tetap harus diuji di peramban.

**Aturan tambahan karena palet gelap:**

- Teks di atas tombol pink terisi memakai `--color-on-accent` (gelap), bukan putih. Putih hanya di tombol kaca atau garis tepi.
- `--color-glow` (#2B58A8) hanya untuk pendar dekoratif, tidak untuk teks atau ikon penting.
- Teks di atas gambar diberi scrim gradien dari `--color-bg`.
- Efek kaca dan glow mahal di HP: glow dibuat dari gradien radial statis (bukan filter blur); `backdrop-filter` hanya untuk nav dan satu atau dua panel besar; sediakan latar padat lewat `@supports not (backdrop-filter: blur(1px))`.
- Gradien dan bayangan (misalnya `--gradient-sky`, `--gradient-arc`, `--glow-blue`, `--radius-arch`) didefinisikan di `tokens.css` dari palet mentah, tidak di komponen.

**Arah visual dari gambar referensi:** navigasi pil kaca (logo di kiri, menu di tengah, hamburger di mobile); judul dengan kata kedua berwarna pink; kartu berbentuk lengkung dengan sudut sangat bulat; deret tiga kartu dengan kartu tengah menjadi fokus dan kartu samping meredup; lengkung pink besar di dasar; pendar biru di horizon. \[Saran\] Untuk section Karya, tampilan tiga kartu fokus itu bisa menjadi bentuk detail kategori (menggantikan grid biasa); belum disetujui, dibahas setelah preview kasar.

Tipografi dan jarak juga dijadikan token (`--font-heading`, `--font-body`, `--space-1` sampai `--space-8`). Huruf sans-serif geometris seperti pada gambar referensi bisa jadi acuan; jenis huruf final menunggu keputusan Shanda.

## 9. Keamanan

Tidak ada sistem yang kebal; tujuannya memperkecil permukaan serangan.

- **Situs statis:** tidak ada server atau database buatan sendiri yang terbuka ke publik.
- **Keluaran aman:** teks dirender sebagai teks; dilarang `dangerouslySetInnerHTML`; tautan hanya skema `https:`, `mailto:`, `tel:`; tautan luar memakai `rel="noopener noreferrer"`.
- **Video:** hanya embed dari domain yang masuk daftar izin (misalnya YouTube-nocookie).
- **Header keamanan (CSP dan lainnya)** di berkas `_headers`/`netlify.toml`: sumber skrip hanya dari diri sendiri dan penyedia Turnstile; gambar dari domain sendiri dan CDN Sanity; bingkai hanya dari pemutar video yang diizinkan; larang `object-src` dan `frame-ancestors` selain diri sendiri.
- **CMS:** login lewat akun Google dengan 2FA; Shanda berperan editor; CORS Sanity dibatasi ke domain situs; tidak ada token di repo atau di browser.
- **Formulir kontak:** layanan pihak ketiga (misalnya Formspree atau Web3Forms) ditambah Cloudflare Turnstile dan honeypot; hanya mengumpulkan nama, email, pesan.
- **Rantai pasokan:** dependensi sedikit (react, gsap, lenis, matter-js, klien dan pembuat URL gambar Sanity); versi dikunci; Dependabot aktif; `npm audit` sebelum rilis; paket baru harus dipilih dengan versi yang sudah beberapa minggu beredar.
- **Akun:** 2FA di domain/registrar, Netlify, Sanity, dan GitHub.
- **Kepemilikan:** semua akun atas nama Shanda; Angga sebagai kolaborator.

## 10. Aksesibilitas, Performa, dan Responsif

**Aksesibilitas**

- Tautan lompat ke konten; urutan fokus mengikuti urutan visual; indikator fokus selalu terlihat.
- Alt text wajib dari CMS; lightbox menjebak fokus dan bisa ditutup dengan Esc.
- Tombol putar video dan folder adalah `button` sungguhan; bisa dioperasikan keyboard.
- `prefers-reduced-motion` mematikan pin dan scrub, serta menyetop lanyard.

**Anggaran performa (target)**

- JS awal maksimal sekitar 200 KB gzip; komponen lanyard dimuat belakangan.
- LCP di bawah 2,5 detik pada 4G; CLS di bawah 0,1.
- Gambar lewat CDN Sanity (format modern, lebar terukur), `loading="lazy"` kecuali hero.
- Skor Lighthouse mobile minimal 85 untuk performa dan 95 untuk aksesibilitas.

**Titik henti responsif**

| Lebar | Perubahan |
| --- | --- |
| Desktop (di atas 1024px) | Tata letak penuh, kursor aktif |
| Tablet (768 sampai 1024px) | Dua kolom jadi satu di roadmap; folder tetap tiga baris kecil |
| Mobile (di bawah 768px) | Satu kolom; folder bertumpuk; cover-up semi-otomatis; foto galeri dikurangi; panjang scroll animasi dipangkas |

## 11. Kerangka Teknis

```
/ (repo)
  AGENTS.md          aturan singkat untuk AI (maks 1 halaman)
  docs/PRD.md        dokumen ini
  docs/PROGRESS.md   status dan langkah berikut
  src/
    styles/tokens.css
    content/         data contoh (bentuk sama dengan Sanity)
    components/      Nav, Hero, Lanyard, Profile, Roadmap, Works, Gallery, Contact
    lib/             scroll (Lenis+GSAP), tokens-reader, sanity
  studio/            proyek Sanity Studio
```

Lisensi pustaka (GSAP, Lenis, Matter.js) perlu dikonfirmasi singkat sebelum rilis komersial.

## 12. Biaya dan Kepemilikan

| Komponen | Biaya | Catatan |
| --- | --- | --- |
| Domain | Berbayar, tahunan | Satu-satunya biaya tetap; harga tergantung ekstensi dan registrar (belum dicek) |
| Hosting Netlify Free | Rp0 | 300 kredit per bulan; cukup untuk situs statis berlalu lintas kecil |
| Sanity Free | Rp0 | 20 kursi, 2 dataset publik, 10 ribu dokumen, 1 juta permintaan CDN per bulan |
| Formulir (pihak ketiga) | Rp0 | Batas gratis belum dicek |

Siapa yang membayar domain tahunan: **\[Tunggu Shanda\]**. Batas paket gratis dapat berubah; cek ulang sebelum rilis.

## 13. Strategi Pengerjaan dengan Tools Gratis

### 13.1 Prinsip

1. **Satu sesi, satu hasil kecil** yang bisa diuji. Jangan memulai fitur yang tidak selesai sebelum kuota habis.
2. **Konteks lewat berkas, bukan ingatan.** Setiap sesi AI dibuka dengan membaca `AGENTS.md` (pendek) dan `docs/PROGRESS.md`; PRD ini dibaca hanya bagian yang relevan.
3. **Yang berisiko dikerjakan paling akhir** (lanyard), dengan cadangan statis.
4. **Deploy lebih awal** (akhir Fase 2) supaya masalah hosting ketahuan sebelum banyak kode.
5. **Commit di akhir tiap sesi**, termasuk pekerjaan setengah jadi, dengan catatan "berhenti di mana".
6. **Jangan tempel bundel minified referensi ke chat AI.** Ringkasan temuannya sudah ada (bagian 14).

### 13.2 Fase

| Fase | Isi | Hasil yang diterima bila... | Perkiraan sesi |
| --- | --- | --- | --- |
| 0 Fondasi | Repo, Vite+React, `tokens.css`, aturan lint warna, Lenis+GSAP tersinkron, nav pil, AGENTS.md | `npm run build` lolos; tidak ada hex di luar token | 1 sampai 2 |
| 1 Section statis | Profil, Roadmap (tanpa efek), Karya (tab dan lightbox), Kontak, dengan data contoh JSON | Semua section tampil benar di mobile dan desktop | 2 sampai 3 |
| 2 Sanity dan Deploy | Skema, Studio, data awal, ambil data saat build, webhook, CSP, deploy Netlify, domain | Shanda bisa mengubah satu teks lalu situs ikut berubah | 2 sampai 3 |
| 3 Gerak berisiko rendah | Border zoom-out, folder ke detail, galeri zoom | Mulus di HP kelas menengah; reduced motion berfungsi | 2 sampai 3 |
| 4 Gerak sedang | Cover-up kursor, roadmap interaktif | Tanpa lag; mobile punya perilaku pengganti | 1 sampai 2 |
| 5 Lanyard 2D | Komponen terisolasi, dimuat belakangan, drag sentuh, cadangan statis | Bisa ditarik dan memantul; tidak mengganggu scroll | 2 sampai 3 |
| 6 Pengerasan | Aksesibilitas, anggaran performa, header keamanan, uji Safari dan Android, audit dependensi | Semua kriteria di bagian 15 terpenuhi | 1 sampai 2 |
| 7 Serah terima | Pindah kepemilikan akun, panduan 1 halaman untuk Shanda, uji ganti warna lewat `tokens.css` | Shanda mencoba sendiri tanpa bantuan | 1 |

Perkiraan total 12 sampai 19 sesi. Fase P (bagian 13.5) disisipkan setelah Fase 1 dan tidak termasuk hitungan ini; perkiraannya 3 sampai 4 sesi. Semua angka adalah estimasi perencana, bukan janji.

### 13.3 Pembagian tools AI \[Putusan\]

Kamu memakai Claude, Gemini, Antigravity, dan Opencode dengan 9router sebagai cadangan, sesuai kebutuhan. Usulan pembagian, silakan ubah menurut kuota yang tersisa:

| Jenis tugas | Tool yang cocok |
| --- | --- |
| Perencanaan, arsitektur, logika sulit (fisika lanyard, koreografi scroll), tinjauan kode dan keamanan | Claude |
| Pembacaan dokumen panjang, riset, penulisan teks isi/copy, ide visual | Gemini |
| Pengerjaan banyak berkas dalam satu fase (scaffolding, komponen berulang) | Antigravity |
| Tugas kecil dan mekanis (penyetelan gaya, data contoh, dokumentasi) atau saat kuota lain habis | Opencode via 9router |

Bila kuota habis di tengah tugas: commit, tulis di `PROGRESS.md` "berhenti di langkah X, berkas Y", lalu lanjutkan di tool lain.

### 13.4 Templat prompt per sesi

```
Tujuan: <satu hasil, misalnya "komponen Roadmap dengan panel scroll">
Baca dulu: AGENTS.md, docs/PROGRESS.md, bagian 5.4 PRD
Batasan: tanpa hex di luar tokens.css; hanya transform dan opacity;
         dukung prefers-reduced-motion; tanpa dependensi baru
Kriteria selesai: <butir dari fase>
Di luar lingkup: <apa yang tidak boleh disentuh>
Akhiri dengan: ringkasan perubahan dan update PROGRESS.md
```

### 13.5 Preview Kasar untuk Shanda (Fase P)

PRD ini cukup untuk membuat preview kasar, asalkan preview dibatasi pada hal yang perlu diputuskan Shanda dan bukan situs jadi. Angga membuatnya sendiri; peran perencana hanya menyusun, membimbing, dan menyarankan.

**Keputusan yang ingin ditangkap dari Shanda lewat preview:**

1. Palet Twilight Pink & Blue dan suasana gelap sudah sesuai.
2. Urutan section dan kesan efek pembuka (apakah terasa profesional, atau terlalu ramai).
3. Tiga kategori karya dan bahan apa yang perlu ia siapkan.
4. Foto dan kontak yang akan dipakai.

**Isi preview:**

| Elemen | Masuk? | Bentuk di preview |
| --- | --- | --- |
| `tokens.css` dengan palet | Ya | Penuh; ini inti preview |
| Nav pil kaca | Ya | Penanda aktif sederhana |
| Hero dengan border zoom-out lalu sambutan | Ya | Satu ScrollTrigger `scrub`; berdampak besar, biaya kecil |
| Kartu lanyard | Tidak | Kartu statis tergantung, tanpa fisika |
| Profil dengan cover-up | Sebagian | Satu foto statis; cover-up hanya bila foto pasangan sudah ada |
| Roadmap | Ya | Panel scroll sederhana tanpa efek aktif |
| Karya: tiga folder lalu tab detail | Ya | Hover sederhana, klik menggulir ke tab; ini permintaan inti klien |
| Galeri foto zoom | Opsional | Hanya bila waktu tersisa |
| Kontak | Ya | Tampilan saja, formulir belum terhubung |
| Sanity, formulir sungguhan, CSP, domain | Tidak | Data contoh JSON berbentuk sama dengan skema Sanity |

**Aturan preview:**

- Semua teks dan gambar placeholder diberi tanda "Contoh" agar tidak dikira final.
- Dipublikasikan di alamat Netlify bawaan (gratis), tanpa domain, dengan `noindex` agar tidak muncul di mesin pencari.
- Diperiksa di Chrome desktop dan satu HP; tanpa hex di luar `tokens.css`.
- Kode Fase P adalah kode Fase 0, 1, dan 3 yang kelak dipakai ulang, bukan prototipe buang, karena bentuk datanya sudah sama.

**Urutan sesi (estimasi 3 sampai 4):**

1. Fondasi: repo, `tokens.css` dengan palet, aturan lint warna, Lenis dan GSAP tersinkron.
2. Hero, border zoom-out, nav, profil statis.
3. Roadmap dan Karya (folder lalu tab).
4. Kontak, polesan, uji mobile, deploy ke alamat Netlify bawaan.

Bila melewati 4 sesi, hentikan dan tunjukkan apa adanya. Tulis di pesan ke Shanda bahwa ini rancangan kasar: animasi dan konten final menyusul, dan lanyard berfisika belum ada.

**Pertanyaan untuk Shanda setelah melihat preview:**

- Apakah palet dan suasana gelapnya cocok?
- Apakah efek pembuka terasa pas, kurang, atau berlebihan?
- Apakah tiga kategori karya sudah benar, dan berapa karya tiap kategori?
- Foto apa yang akan dipakai (profil, pasangan cover-up, galeri), dan boleh dipajang?
- Kontak mana yang dipublikasikan?

**Selesai bila:** build lolos, preview terbuka untuk Shanda, dan daftar pertanyaan di atas terkirim.

## 14. Catatan dari Analisis Referensi

- **Alfari.my.id:** React dengan GSAP dan ScrollTrigger; komponen lanyard dimuat terpisah (lazy chunk) dan aset dimuat awal dengan indikator progres; memakai Supabase untuk datanya.
- **Portofolio Eka Wahyu:** React dengan Lenis; scroll-snap, `position: sticky`, `clip-path`, `mask-image`, dan sejumlah kanvas. Tidak ada GSAP atau Three.js di bundelnya.
- **Kesimpulan:** hanya lanyard yang berat; sisanya bisa dicapai dengan CSS dan scroll yang murah.

## 15. Kriteria Selesai (seluruh proyek)

- Enam section dan enam interaksi berfungsi di Chrome, Safari iOS, dan Chrome Android.
- Tanpa hex di luar `tokens.css`; ganti satu preset tema mengubah seluruh situs.
- Shanda menambah satu karya di Sanity dan melihatnya tampil, tanpa bantuan.
- Anggaran performa dan aksesibilitas bagian 10 terpenuhi.
- Header keamanan aktif; audit dependensi bersih; akun memakai 2FA.
- Domain, hosting, dan CMS sudah atas nama Shanda; panduan serah terima selesai.

## 16. Risiko dan Mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Drag lanyard bentrok dengan scroll sentuh | Drag hanya di kartu; `touch-action: none` di kartu; cadangan statis |
| Lag di Android kelas menengah | Hanya transform/opacity; kurangi foto di mobile; hentikan simulasi saat tidak terlihat |
| Konflik pin ScrollTrigger dengan Lenis | Satu loop `requestAnimationFrame`; uji lebih awal di Fase 0 |
| Kredit Netlify cepat habis oleh seringnya build | Sunting berkelompok; opsi ambil data saat runtime |
| Konten dari Shanda terlambat | Data contoh dengan bentuk sama; batas waktu untuk setiap bahan |
| Revisi warna di akhir | Token dan preset sejak awal |
| Kuota AI habis di tengah | Sesi kecil, PROGRESS.md, tool cadangan |
| Batas paket gratis berubah | Cek ulang sebelum rilis; hosting statis mudah dipindah |
| Efek `mask-image` dan `backdrop-filter` di Safari | Prefiks `-webkit-` dan uji Safari di Fase 6 |

## 17. Pertanyaan Terbuka

**Untuk Shanda**

1. Konfirmasi palet Twilight Pink & Blue (bagian 8) lewat preview kasar: cocok, atau ada yang diubah?
2. Foto profil dan foto pasangan untuk cover-up; foto kegiatan untuk galeri; izin memajang foto orang lain.
3. Daftar final kategori karya dan jumlah karya awal tiap kategori.
4. Kanal kontak yang dipakai dan nomor/email yang boleh dipublikasikan.
5. Teks bio dan sambutan; nama domain yang diinginkan; siapa yang membayar domain tahunan.

**Untuk Angga**

- Cek syarat resmi Cloudflare Pages, batas gratis formulir, dan harga domain.
- Pasang aturan teks gelap di atas tombol pink terisi (bagian 8) sejak Fase 0.

## 18. Keputusan Saya Sendiri (mohon diperiksa)

Hal-hal berikut adalah pilihan perencana yang sudah disetujui Angga pada 1 Desember 2026 (belum dikonfirmasi Shanda):

- Urutan section dan penempatan roadmap sebagai bagian kelompok profil.
- Tafsir "cover-up profil" sebagai lapisan foto yang tersingkap mengikuti kursor.
- Tanpa rich text; JavaScript biasa (bukan TypeScript) agar hemat sesi AI.
- Ambil data saat build dengan webhook; Studio di `*.sanity.studio`.
- Angka teknis (durasi, panjang scroll, batas 12 karya, anggaran performa, perkiraan sesi).
- Pembagian tools AI di bagian 13.3.
