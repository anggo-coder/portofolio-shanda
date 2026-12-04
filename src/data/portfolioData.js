import heroImage from '../assets/images/hero-bg.webp';
import workImageOne from '../assets/images/work-1.webp';
import workImageTwo from '../assets/images/work-2.webp';
import workImageThree from '../assets/images/work-3.webp';

const imageDirectory = 'src/assets/images';

export const portfolioData = {
  images: {
    hero: {
      src: heroImage,
      alt: 'Contoh: visual utama Hero Aulia Shanda'
    },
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
      { id: 'beranda', label: 'Beranda' },
      { id: 'profil', label: 'Profil' },
      { id: 'roadmap', label: 'Riwayat Hidup' },
      { id: 'karya', label: 'Karya' },
      { id: 'kontak', label: 'Hubungi' }
    ]
  },
  hero: {
    title: 'Portofolio Aulia Shanda',
    subtitle: 'Mahasiswa Ilmu Komunikasi di UPN Veteran Jawa Timur.',
    primaryButton: 'Lihat kategori karya',
    secondaryButton: 'Hubungi Aulia'
  },
  profile: {
    title: 'Profil',
    introduction: 'Aulia Shanda menempuh studi Ilmu Komunikasi di UPN Veteran Jawa Timur. Halaman ini merangkum pendidikan dan karya yang akan ditampilkan.',
    cvFileUrl: '',
    cvUrl: ''
  },
  roadmap: {
    title: 'Riwayat Hidup',
    introduction: 'Pilih kategori untuk meninjau riwayat hidup.',
    categories: [
      { id: 'education', label: 'Pendidikan' },
      { id: 'workExperience', label: 'Pengalaman Kerja' },
      { id: 'organization', label: 'Organisasi' },
      { id: 'achievement', label: 'Pencapaian / Prestasi' }
    ],
    items: {
      education: [
        {
          id: 'ilmu-komunikasi',
          period: 'Angkatan 2024',
          title: 'Ilmu Komunikasi',
          institution: 'UPN Veteran Jawa Timur',
          summary: '',
          detail: 'Menempuh studi Ilmu Komunikasi di UPN Veteran Jawa Timur.'
        }
      ],
      workExperience: [],
      organization: [],
      achievement: []
    },
    emptyMessage: 'Contoh: riwayat untuk kategori ini belum ditambahkan.'
  },
  works: {
    kicker: 'Portofolio',
    title: 'Karya',
    introduction: 'Contoh: pilih kategori untuk meninjau tampilan kartu karya.',
    categories: [
      { id: 'desain-visual', label: 'Desain Visual' },
      { id: 'video-konten', label: 'Video Konten' },
      { id: 'keahlian-bukti', label: 'Keahlian dan Bukti' }
    ],
    items: [
      {
        id: 'contoh-karya-1',
        category: 'desain-visual',
        title: 'Contoh karya 1',
        summary: 'Contoh: deskripsi karya belum ditambahkan.',
        image: {
          src: workImageOne,
          alt: 'Contoh: sampul karya pertama'
        }
      },
      {
        id: 'contoh-karya-2',
        category: 'video-konten',
        title: 'Contoh karya 2',
        summary: 'Contoh: deskripsi karya belum ditambahkan.',
        image: {
          src: workImageTwo,
          alt: 'Contoh: sampul karya kedua'
        }
      },
      {
        id: 'contoh-karya-3',
        category: 'keahlian-bukti',
        title: 'Contoh karya 3',
        summary: 'Contoh: deskripsi karya belum ditambahkan.',
        image: {
          src: workImageThree,
          alt: 'Contoh: sampul karya ketiga'
        }
      }
    ],
    emptyMessage: 'Karya akan ditambahkan setelah materi pilihan siap dipublikasikan.'
  },
  contact: {
    title: 'Hubungi Aulia',
    invitation: 'Informasi kontak publik akan ditambahkan setelah disetujui Aulia.',
    channelsTitle: 'Kanal kontak',
    formTitle: 'Kirim pesan',
    channels: [
      { type: 'linkedin', label: 'LinkedIn', value: 'Contoh: belum dikonfirmasi', href: '' },
      { type: 'instagram', label: 'Instagram', value: 'Contoh: belum dikonfirmasi', href: '' },
      { type: 'email', label: 'Email', value: 'Contoh: belum dikonfirmasi', href: '' }
    ],
    channelsEmpty: 'Kanal kontak publik akan ditambahkan setelah dikonfirmasi.',
    lanyard: {
      label: 'Kartu profil',
      name: 'Aulia Shanda',
      role: 'Mahasiswa Ilmu Komunikasi',
      note: 'Angkatan 2024',
      // CMS cardImage: portrait 54:86, .webp/.png, maximum 300 KB.
      cardImage: null,
      // CMS Opsi B: full strip, 120 x 4320 px (36:1, 90 cm x 2.5 cm) or
      // 100 x 4500 px (45:1, 90 cm x 2 cm); .webp/.png, maximum 300 KB.
      // Image bottom maps to the left back-card endpoint; image top maps to the right.
      strapImage: null,
      // Optional CMS name/program text; empty values use name and role above.
      strapText: null,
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
      endpointNotice: 'Formulir memakai Netlify Forms. Pengiriman cadangan memerlukan alamat email publik yang terkonfirmasi.',
      endpointMissingMessage: 'Pengiriman belum tersedia. Periksa koneksi, lalu coba lagi.',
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
