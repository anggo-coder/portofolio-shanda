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
      alt: 'Foto pada kartu profil Aulia Shanda',
      fallbackLabel: 'Contoh: foto kartu belum tersedia.'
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
      { id: 'kontak', label: 'Hubungi' }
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
    channelsTitle: 'Kanal kontak',
    formTitle: 'Kirim pesan',
    channels: [],
    channelsEmpty: 'Kanal kontak publik akan ditambahkan setelah dikonfirmasi.',
    lanyard: {
      label: 'Kartu profil',
      name: 'Aulia Shanda',
      role: 'Mahasiswa Ilmu Komunikasi',
      note: 'Angkatan 2024',
      interactionHint: 'Tarik kartu untuk mengayunkannya, atau gunakan tombol panah saat kartu dipilih.',
      reducedMotionMessage: 'Kartu ditampilkan statis sesuai pengaturan gerak perangkat.',
      loadingMessage: 'Menyiapkan kartu 3D.',
      loadErrorMessage: 'Kartu 3D tidak tersedia. Kartu tetap ditampilkan statis.'
    },
    form: {
      endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
      method: 'POST',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama Anda',
      emailLabel: 'Alamat email',
      emailPlaceholder: 'Alamat email Anda',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tuliskan pesan Anda',
      formNote: 'Nama, alamat email, dan pesan wajib diisi.',
      endpointNotice: 'Endpoint pengiriman belum dikonfigurasi. Pesan belum dapat dikirim.',
      endpointMissingMessage: 'Pengiriman belum dikonfigurasi. Pesan belum terkirim.',
      endpointInvalidMessage: 'Endpoint harus memakai HTTPS atau jalur aman di situs ini.',
      validationMessage: 'Isi nama, alamat email yang valid, dan pesan sebelum mengirim.',
      submittingMessage: 'Mengirim pesan...',
      submitLabel: 'Kirim pesan',
      successMessage: 'Permintaan pesan berhasil dikirim.',
      errorMessage: 'Pesan belum terkirim. Periksa koneksi, lalu coba lagi.'
    },
    footer: {
      text: 'Portofolio Aulia Shanda',
      backToTop: 'Kembali ke atas'
    }
  }
};

export default portfolioData;
