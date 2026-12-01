const imageDirectory = 'src/assets/images';

export const portfolioData = {
  images: {
    profile: {
      src: `${imageDirectory}/aulia-shanda-profile.webp`,
      alt: 'Foto profil Aulia Shanda',
      fallbackLabel: 'Contoh: foto Aulia Shanda belum tersedia.'
    },
    profileCover: {
      src: `${imageDirectory}/aulia-shanda-cover.webp`,
      alt: 'Foto lapisan profil Aulia Shanda'
    },
    lanyard: {
      src: `${imageDirectory}/aulia-shanda-card.webp`,
      alt: 'Foto pada kartu profil Aulia Shanda'
    },
    gallery: []
  },
  nav: {
    logo: 'Aulia Shanda',
    links: [
      { id: 'hero', label: 'Beranda' },
      { id: 'profil', label: 'Profil' },
      { id: 'roadmap', label: 'Pendidikan' },
      { id: 'karya', label: 'Karya' },
      { id: 'kontak', label: 'Kontak' }
    ]
  },
  hero: {
    title: 'Portofolio Aulia Shanda',
    subtitle: 'Mahasiswa Ilmu Komunikasi di UPN Veteran Jawa Timur.',
    primaryButton: 'Lihat kategori karya',
    secondaryButton: 'Hubungi Aulia',
    visualLabel: 'Ilmu Komunikasi, UPN Veteran Jawa Timur'
  },
  profile: {
    title: 'Profil',
    introduction: 'Aulia Shanda menempuh studi Ilmu Komunikasi di UPN Veteran Jawa Timur. Halaman ini merangkum pendidikan dan karya yang akan ditampilkan.',
    highlights: [
      'Ilmu Komunikasi',
      'UPN Veteran Jawa Timur',
      'Angkatan 2024'
    ]
  },
  roadmap: {
    title: 'Pendidikan dan Log Prestasi',
    introduction: 'Riwayat pendidikan dan catatan prestasi Aulia Shanda.',
    education: {
      title: 'Pendidikan',
      items: [
        {
          id: 'ilmu-komunikasi',
          period: 'Angkatan 2024',
          title: 'Ilmu Komunikasi',
          summary: 'UPN Veteran Jawa Timur',
          detail: 'Menempuh studi Ilmu Komunikasi di UPN Veteran Jawa Timur.'
        }
      ]
    },
    achievements: {
      title: 'Log Prestasi',
      items: [],
      emptyMessage: 'Belum ada catatan prestasi untuk ditampilkan.'
    }
  },
  works: {
    kicker: 'Portofolio',
    title: 'Karya',
    introduction: 'Pilih kategori untuk melihat karya yang akan ditampilkan.',
    categories: [
      { id: 'desain-visual', label: 'Desain Visual' },
      { id: 'video-konten', label: 'Video Konten' },
      { id: 'keahlian-bukti', label: 'Keahlian dan Bukti' }
    ],
    items: [],
    emptyMessage: 'Karya akan ditambahkan setelah materi pilihan siap dipublikasikan.'
  },
  contact: {
    title: 'Hubungi Aulia',
    invitation: 'Informasi kontak publik akan ditambahkan setelah disetujui Aulia.',
    channels: [],
    channelsEmpty: 'Kanal kontak publik akan ditambahkan setelah dikonfirmasi.',
    lanyard: {
      label: 'Kartu profil',
      name: 'Aulia Shanda',
      role: 'Mahasiswa Ilmu Komunikasi',
      note: 'Angkatan 2024'
    },
    form: {
      nameLabel: 'Nama',
      namePlaceholder: 'Nama Anda',
      emailLabel: 'Alamat email',
      emailPlaceholder: 'Alamat email Anda',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tuliskan pesan Anda',
      previewNote: 'Formulir ini belum terhubung ke layanan pengiriman. Pesan tidak akan dikirim.',
      submitLabel: 'Kirim pratinjau',
      successMessage: 'Pratinjau formulir selesai. Pesan belum dikirim.'
    },
    footer: {
      text: 'Portofolio Aulia Shanda',
      backToTop: 'Kembali ke atas'
    }
  }
};

export default portfolioData;
