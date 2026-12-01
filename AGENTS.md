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
