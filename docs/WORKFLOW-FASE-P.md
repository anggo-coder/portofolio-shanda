# Rencana Kerja Fase P: Preview Kasar Landing Page Portofolio

> Untuk Angga dan AI pembantu. Kerjakan tugas satu per satu, centang saat selesai.
> Turunan dari `docs/PRD.md` (bagian 13.5). Prompt tiap sesi (P1 sampai P4 dan Prompt Lanjut) ada di chat; berkas ini memegang urutan, antarmuka, dan pemeriksaan.

**Tujuan:** preview kasar yang bisa dibuka Shanda lewat satu tautan Netlify: palet Twilight Pink & Blue, hero dengan border zoom-out, roadmap, Karya (folder lalu tab), dan kontak versi tampilan.

**Arsitektur:** SPA satu halaman (Vite + React, JavaScript). Konten dari empat berkas JSON di `src/content/` yang bentuknya sama dengan skema Sanity kelak. Warna hanya di `tokens.css`. Scroll memakai Lenis yang disinkronkan dengan ScrollTrigger.

**Tumpukan:** `react`, `react-dom`, `vite`, `gsap` (ScrollTrigger), `lenis`. Tidak ada dependensi lain.

**Spesifikasi:** `docs/PRD.md` bagian 4, 5.1, 5.4, 5.5, 6, 8, 13.5.

## Batasan Global (nilai dari PRD)

- Tanpa hex, `rgb(<angka>`, atau `hsl(<angka>` di luar `src/styles/tokens.css`. Cek dengan `npm run check:colors`.
- Komponen hanya memakai token semantik (`--color-*`). Teks di atas tombol pink terisi memakai `--color-on-accent`, bukan putih.
- Animasi hanya `transform` dan `opacity`; patuhi `prefers-reduced-motion`.
- Panjang scroll hero: `+=120%` desktop, `+=80%` di bawah 768px; easing `power2.inOut`.
- Titik henti responsif: 768px dan 1024px. Gunakan `100svh`, bukan `100vh`.
- Maksimal 12 karya per kategori. Tiga kategori: `desain-visual`, `video-konten`, `keahlian`.
- Tanpa `dangerouslySetInnerHTML`. Tautan hanya `https:`, `mailto:`, `tel:`.
- JavaScript biasa, bukan TypeScript. Versi paket dikunci (`--save-exact`) dan sudah beredar lebih dari 14 hari (cek `npm view <paket> time --json`).
- Semua teks isi dan gambar placeholder diberi tanda "Contoh". Preview diberi `noindex`.

## Fokus Tinjauan (paling mungkin merusak; tiap butir punya pemeriksaan di tugas pemiliknya)

1. `prefers-reduced-motion` aktif: hero tidak di-pin, konten langsung terlihat. (Tugas 2)
2. Ubah ukuran atau putar layar: tidak ada ruang kosong tersisa dari pin. (Tugas 2)
3. Kategori kosong atau `cover` bernilai `null`: tampil "Segera hadir" atau gradien placeholder, tidak crash. (Tugas 3)
4. Hash `#karya-video-konten` saat dimuat memilih tab itu; hash tidak valid diabaikan. (Tugas 3)
5. URL berbahaya di JSON (`javascript:`, `data:`) ditolak. (Tugas 4)

## Peta Berkas

```
index.html                      meta viewport + robots noindex
AGENTS.md                       aturan singkat untuk AI
docs/PRD.md                     PRD (unduh dari Doc sebagai Markdown)
docs/PROGRESS.md                status dan langkah berikut
docs/WORKFLOW-FASE-P.md         berkas ini
netlify.toml                    build + publish saja
scripts/check-colors.mjs        pemeriksa warna
scripts/safeurl.test.mjs        uji isSafeUrl (node:test)
src/main.jsx, src/App.jsx
src/styles/tokens.css           satu-satunya tempat warna
src/styles/base.css
src/lib/scroll.js               initScroll, scrollToId
src/lib/tokens.js               readToken
src/lib/useReducedMotion.js
src/lib/safeUrl.js              isSafeUrl
src/content/site.json, categories.json, works.json, timeline.json
src/components/Nav.jsx, Hero.jsx, Profile.jsx, Roadmap.jsx, Works.jsx, WorkCard.jsx, Contact.jsx (+ .css masing-masing)
```

## Tugas 0: Persiapan manual (sekali, tanpa AI)

- [ ] Unduh PRD dari Doc sebagai Markdown, simpan ke `docs/PRD.md`.
- [ ] Buat repo git kosong; salin berkas ini ke `docs/WORKFLOW-FASE-P.md`.
- [ ] Buat `AGENTS.md` dan `docs/PROGRESS.md` dari templat di bagian bawah.
- [ ] Tidak perlu gambar: kartu dan foto memakai gradien dari token. (Jangan memakai gambar dari referensi klien; hak ciptanya bukan milikmu.)
- [ ] Cek sisa kuota tiap tool AI; pilih tool untuk sesi pertama (lihat "Pembagian tool").

## Tugas 1: Fondasi (sesi 1, Prompt P1)

**Berkas:** buat semua yang berlabel fondasi di Peta Berkas: `package.json` (Vite), `index.html`, `src/main.jsx`, `src/App.jsx`, `tokens.css`, `base.css`, `scroll.js`, `tokens.js`, `useReducedMotion.js`, `check-colors.mjs`.

**Antarmuka yang dihasilkan:**
- `initScroll(): { lenis: Lenis, destroy: () => void }`
- `scrollToId(id: string): void`
- `readToken(name: string): string` (contoh `readToken('--color-accent')`)
- `useReducedMotion(): boolean`
- Id section: `hero`, `profil`, `roadmap`, `karya`, `kontak`

**Langkah:**
- [ ] Scaffold Vite React JS; pasang `gsap` dan `lenis` dengan `--save-exact` setelah cek umur versi.
- [ ] `tokens.css`: palet mentah + token semantik persis tabel PRD bagian 8.
- [ ] `check-colors.mjs` dengan skrip npm `check:colors`.
- [ ] `scroll.js`, `tokens.js`, `useReducedMotion.js`, `App.jsx` dengan lima section kosong.
- [ ] **Cek:** `npm run build` sukses; `npm run check:colors` menulis `OK`.
- [ ] **Cek negatif:** tambahkan sementara `color:#fff` di `App.jsx`; `check:colors` harus gagal dan menyebut berkas:baris; hapus lagi.
- [ ] **Cek manual:** `npm run dev`, scroll halus, konsol tanpa error.
- [ ] Update `PROGRESS.md`; commit `feat: fondasi tokens, scroll, dan cek warna`.

## Tugas 2: Nav, Hero, Profil (sesi 2, Prompt P2)

**Berkas:** `site.json`, `Nav.jsx`, `Hero.jsx`, `Profile.jsx` (+ css), ubah `App.jsx`.

**Antarmuka:**
- Memakai: `initScroll`, `scrollToId`, `readToken`, `useReducedMotion`.
- Menghasilkan: `Site = { name, role, tagline, bioShort, bioLong, email, links: [{label, url}] }`; `<Nav items={[{id, label}]} />`; `<Hero site />`; `<Profile site />`.

**Langkah:**
- [ ] `site.json` dengan data contoh (teks berawalan "[Contoh]").
- [ ] `Nav`: pil kaca, item Beranda/Profil/Karya/Kontak, tombol "Hubungi", penanda aktif lewat IntersectionObserver.
- [ ] `Hero`: pin + scrub, `.hero__frame` scale 1 ke 3 dan opacity 1 ke 0, sambutan muncul di separuh akhir, lalu konten + kartu lanyard statis.
- [ ] `Profile`: foto gradien + inisial, `bioLong`.
- [ ] **Cek:** `build` dan `check:colors` lolos.
- [ ] **Cek fokus tinjauan 1:** aktifkan "kurangi gerakan" di OS; hero tidak di-pin, konten langsung terlihat.
- [ ] **Cek fokus tinjauan 2:** ubah lebar ke 375px dan kembali ke penuh; tidak ada ruang kosong; tanpa error konsol.
- [ ] Commit `feat: nav, hero border zoom-out, profil`.

## Tugas 3: Roadmap dan Karya (sesi 3, Prompt P3)

**Berkas:** `timeline.json`, `categories.json`, `works.json`, `Roadmap.jsx`, `Works.jsx`, `WorkCard.jsx` (+ css).

**Antarmuka:**
- Memakai: `scrollToId`.
- Menghasilkan: `TimelineItem = { type: 'education'|'experience', org, role, period, tag, order }`; `Category = { slug, title, order, description }`; `Work = { id, title, categorySlug, year, description, cover: string|null }`; `<Roadmap items />`; `<Works categories works />`.
- Kontrak hash: `#karya-<slug>`.

**Langkah:**
- [ ] Data contoh: tiga kategori, minimal satu karya per kategori.
- [ ] `Roadmap`: dua kolom; panel tinggi tetap, `overflow-y: auto`, `scroll-snap-type: y proximity`, pudar atas-bawah dengan `-webkit-mask-image` dan `mask-image`; item aktif lewat IntersectionObserver; panel `tabindex="0"`.
- [ ] `Works`: tiga folder (`<button>`) dengan jumlah karya dan kipasan pratinjau saat hover/fokus; klik mengatur kategori aktif, mengubah hash, lalu `scrollToId('karya-detail')`; detail berupa tab (`role="tablist"`, panah kiri/kanan berpindah) dan grid `WorkCard`.
- [ ] **Cek fokus tinjauan 3:** kosongkan sementara satu kategori di `works.json`, lalu atur `cover: null`; tampil "Segera hadir" dan gradien; kembalikan data.
- [ ] **Cek fokus tinjauan 4:** buka `/#karya-video-konten` langsung; tab itu terpilih dan halaman menggulir ke sana. Buka `/#karya-ngawur`; tidak ada error, tab default terpilih.
- [ ] **Cek keyboard:** Tab ke folder, Enter memilih; panah berpindah tab.
- [ ] `build` dan `check:colors` lolos; commit `feat: roadmap dan karya folder-tab`.

## Tugas 4: Kontak, polesan, deploy (sesi 4, Prompt P4)

**Berkas:** `Contact.jsx` (+ css), `safeUrl.js`, `safeurl.test.mjs`, `netlify.toml`; ubah `App.jsx`, `index.html`.

**Antarmuka:** `isSafeUrl(url: string): boolean`: benar hanya untuk skema `https:`, `mailto:`, `tel:` (tanpa membedakan huruf besar-kecil).

**Langkah:**
- [ ] **Uji dulu:** `safeurl.test.mjs` dengan `node:test`. Kasus: `https://a.com` benar; `HTTPS://A.COM` benar; `mailto:a@b.c` benar; `javascript:alert(1)` salah; `data:text/html,x` salah; string kosong salah. Jalankan `node --test scripts/`; harus gagal sebelum diimplementasi.
- [ ] Implementasi `isSafeUrl`; uji lolos (fokus tinjauan 5).
- [ ] `Contact`: tautan dari `site.json` hanya yang lolos `isSafeUrl`; tombol "Salin email" (`navigator.clipboard.writeText`, cadangan: teks terpilih); formulir hanya tampilan dengan tombol nonaktif berlabel "Formulir aktif di versi final".
- [ ] `index.html`: `<meta name="robots" content="noindex">`. `netlify.toml`: hanya build dan publish `dist`.
- [ ] Polesan: periksa lebar 360px, 768px, 1280px; tidak ada scroll horizontal.
- [ ] **Cek:** `npm run build`, `npm run check:colors`, `node --test scripts/`, `npm audit` (laporkan saja).
- [ ] Deploy ke Netlify Free (hubungkan repo atau seret folder `dist`); buka di satu HP sungguhan dan Chrome desktop.
- [ ] Commit `feat: kontak, noindex, siap deploy`.

## Tugas 5 (opsional, hanya bila sesi 4 selesai cepat): Galeri zoom

Spesifikasi PRD bagian 5.6, lima kartu gradien sebagai placeholder, `scale` dan `opacity` berbasis scroll, lima foto di mobile. Tidak masuk kriteria selesai.

## Alur tiap sesi

1. Buka sesi baru di tool pilihan; tempel prompt sesi itu.
2. Biarkan AI mengerjakan; minta ringkasan perubahan.
3. Jalankan semua langkah "Cek" tugas itu.
4. Bila gagal, kirim ke AI hanya pesan error dan berkas terkait. Jangan tempel seluruh repo atau bundel minified.
5. Commit, lalu pastikan `docs/PROGRESS.md` terbarui.

## Bila kuota habis di tengah sesi

1. Berhenti di keadaan yang masih bisa di-build. Bila tidak bisa, buat cabang `wip/<tugas>` dan commit apa adanya.
2. Isi bagian "Berhenti di" pada `PROGRESS.md`: langkah mana, berkas mana, apa yang belum.
3. Lanjutkan di tool lain dengan Prompt Lanjut.

## Pembagian tool (usulan, sesuaikan dengan kuota)

| Pekerjaan | Tool yang cocok |
|---|---|
| Tugas 1 (banyak berkas, mekanis) | Antigravity atau Opencode via 9router |
| Tugas 2 (koreografi scroll hero) | Claude |
| Tugas 3 (komponen dan interaksi) | Antigravity, atau Claude bila kuota longgar |
| Tugas 4 (kontak, uji, deploy) | Opencode via 9router |
| Teks pesan ke Shanda | Gemini |
| Tinjauan akhir (warna, aksesibilitas, fokus tinjauan) | Claude |

## Templat pesan ke Shanda

> Halo Shanda, ini preview kasar landing page portofolio-mu: [tautan]. Masih rancangan awal: teks dan isi masih "Contoh", animasi dan fitur final menyusul, dan kartu identitas yang bisa ditarik belum ada. Tolong lihat di HP dan laptop, lalu jawab: (1) palet dan suasana gelapnya cocok? (2) efek pembuka terasa pas, kurang, atau berlebihan? (3) tiga kategori karya (Desain Visual, Video Konten, Keahlian dan Bukti) sudah benar, dan kira-kira berapa karya tiap kategori? (4) foto apa yang akan dipakai dan boleh dipajang? (5) kontak mana yang dipublikasikan?

## Templat `AGENTS.md`

```markdown
# AGENTS.md
Proyek: preview kasar landing page portofolio (lihat docs/PRD.md; Fase P = bagian 13.5).
Mulai tiap sesi: baca docs/PROGRESS.md, lalu hanya bagian PRD yang disebut di tugas.
Tumpukan: Vite + React (JavaScript), gsap (ScrollTrigger), lenis. Dilarang menambah dependensi tanpa izin.

Aturan:
1. Tidak ada hex, rgb(<angka>, atau hsl(<angka> di luar src/styles/tokens.css. Jalankan `npm run check:colors` sebelum commit.
2. Komponen hanya memakai token semantik (--color-*). Teks di atas tombol pink terisi memakai --color-on-accent.
3. Animasi hanya transform dan opacity. Patuhi prefers-reduced-motion.
4. Tanpa dangerouslySetInnerHTML. Tautan hanya https:, mailto:, tel:.
5. Semua teks dan gambar placeholder diberi tanda "Contoh".
6. Jangan menyentuh berkas di luar tugas. Jangan merapikan atau menulis ulang kode yang tidak diminta.
7. Akhiri dengan: ringkasan perubahan, update docs/PROGRESS.md, saran pesan commit.
```

## Templat `docs/PROGRESS.md`

```markdown
# PROGRESS
Tugas berikutnya: Tugas 1
Terakhir selesai: (belum ada)
Berhenti di: (kosong)

## Riwayat
- (tanggal) Tugas N selesai: ringkasan satu baris, hasil cek

## Catatan keputusan
- (hal yang diputuskan di tengah jalan dan alasannya)
```

## Selesai bila

- [ ] Tugas 1 sampai 4 centang semua, termasuk lima pemeriksaan fokus tinjauan.
- [ ] `build`, `check:colors`, dan `node --test scripts/` lolos.
- [ ] Preview terbuka untuk Shanda di alamat Netlify bawaan, `noindex`, diperiksa di Chrome desktop dan satu HP.
- [ ] Pesan ke Shanda terkirim beserta lima pertanyaannya.
