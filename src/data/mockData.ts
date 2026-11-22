import { VillageInfo, VillageUser, UmkmProduct, ServiceApplication, TaxBill, VillageActivity } from '../types/village';

export const mockVillageInfo: VillageInfo = {
  name: 'Desa Balonggebang',
  subdistrict: 'Kecamatan Gondang',
  district: 'Kabupaten Nganjuk',
  province: 'Jawa Timur',
  postalCode: '64451',
  phone: '0812-3456-7890',
  email: 'pemdes.balonggebang@nganjukkab.go.id',
  address: 'Jl. Raya Gondang - Nganjuk No. 12, Balonggebang',
};

//user demo
export const mockCurrentUser: VillageUser = {
  id: 1,
  name: 'R. YOON',
  nik: '3518042508930002',
  phone: '081389012345',
  dusun: 'Dusun Balonggebang Krajan',
  rt: '02',
  rw: '01',
  isVerified: true,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
};

// data umkm masih statis, nanti akan diganti dengan data dari API desa (back end)
export const mockUmkmList: UmkmProduct[] = [
  {
    id: 1,
    name: 'Bawang Merah Goreng Khas Nganjuk',
    ownerName: 'Ibu Sumiati',
    price: 35000,
    dusun: 'Dusun Balonggebang Krajan',
    category: 'Kuliner',
    image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600&auto=format&fit=crop&q=80',
    description: 'Bawang merah asli varietas super Nganjuk, digoreng renyah tanpa pengawet. Gurih, wangi, dan cocok untuk lauk sehari-hari.',
    whatsapp: '6281234567891',
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Keripik Tempe Renyah Gurih',
    ownerName: 'Pak Joko Santoso',
    price: 15000,
    dusun: 'Dusun Gebang Kulon',
    category: 'Kuliner',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=600&auto=format&fit=crop&q=80',
    description: 'Keripik tempe kedelai murni dengan bumbu rempah tradisional khas desa Balonggebang. Sangat renyah dan tahan hingga 2 bulan.',
    whatsapp: '6281234567892',
    isFeatured: true,
  },
  {
    id: 3,
    name: 'Madu Hutan Alami Balonggebang',
    ownerName: 'Mas Danang',
    price: 75000,
    dusun: 'Dusun Kedungdowo',
    category: 'Olahan',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80',
    description: 'Madu murni hasil peternakan lebah alami hutan lereng desa. Tanpa pemanis buatan, kaya khasiat untuk daya tahan tubuh.',
    whatsapp: '6281234567893',
    isFeatured: true,
  },
  {
    id: 4,
    name: 'Anyaman Bambu Besek Tradisional',
    ownerName: 'Mbah Karto',
    price: 10000,
    dusun: 'Dusun Sukorejo',
    category: 'Kerajinan',
    image: 'https://images.unsplash.com/photo-1584990347449-3990479f6ca3?w=600&auto=format&fit=crop&q=80',
    description: 'Besek anyaman bambu rapi ramah lingkungan untuk wadah oleh-oleh, hajatan, dan catering. Kuat dan halus.',
    whatsapp: '6281234567894',
    isFeatured: true,
  },
  {
    id: 5,
    name: 'Sambel Pecel Khas Gondang',
    ownerName: 'Bu Eni',
    price: 25000,
    dusun: 'Dusun Balonggebang Krajan',
    category: 'Kuliner',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
    description: 'Sambel bumbu pecel kacang sangrai dengan daun jeruk segar. Tersedia tingkat pedas sedang dan pedas mantap.',
    whatsapp: '6281234567895',
    isFeatured: false,
  },
  {
    id: 6,
    name: 'Bibit Tanaman Cabai Rawit & Bawang',
    ownerName: 'Kelompok Tani Makmur',
    price: 5000,
    dusun: 'Dusun Gebang Kulon',
    category: 'Pertanian',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985c?w=600&auto=format&fit=crop&q=80',
    description: 'Bibit polibag siap tanam berkualitas tahan hama, hasil semai petani lokal desa.',
    whatsapp: '6281234567896',
    isFeatured: false,
  },
];

//list nama dusun (kalo salah mohon diganti sesuai data desa)
export const mockDusunList = [
  'Semua Dusun',
  'Dusun Balonggebang Krajan',
  'Dusun Gebang Kulon',
  'Dusun Kedungdowo',
  'Dusun Sukorejo',
];

//list ajuan surat (masih statis, nanti akan diganti dengan data dari API desa (back end))
export const mockApplications: ServiceApplication[] = [
  {
    id: 'APP-001',
    trackingNumber: 'BLG/SRT/2026/0291',
    type: 'Surat Keterangan Tidak Mampu (SKTM)',
    date: '06 Nov 2026, 09:15 WIB',
    status: 'diterima',
    statusLabel: 'Diterima',
    notes: 'Surat telah ditandatangani secara digital oleh Kepala Desa. Silakan unduh dokumen atau ambil fisik di loket Balai Desa.',
    applicantName: 'R. YOON',
    estimatedCompletion: 'Selesai',
    pdfDownloadUrl: '#',
  },
  {
    id: 'APP-002',
    trackingNumber: 'BLG/UMKM/2026/0084',
    type: 'Pengajuan UMKM (Katering Nasi Kotak Berkah)',
    date: '04 Nov 2026, 14:30 WIB',
    status: 'ditolak',
    statusLabel: 'Ditolak',
    rejectReason: 'Foto tempat usaha buram dan nomor WhatsApp belum terhubung ke akun WhatsApp aktif. Silakan ajukan ulang dengan foto jelas.',
    applicantName: 'R. YOON',
    estimatedCompletion: 'Ditolak',
  },
  {
    id: 'APP-003',
    trackingNumber: 'BLG/PJK/2026/1029',
    type: 'Pembayaran Pajak Bumi & Bangunan (PBB-P2)',
    date: '02 Nov 2026, 11:00 WIB',
    status: 'diproses',
    statusLabel: 'Sedang Diproses',
    notes: 'Pembayaran via QRIS sedang diverifikasi oleh Bapenda dan Petugas Pungut Desa.',
    applicantName: 'R. YOON',
    estimatedCompletion: 'Estimasi: 1x24 Jam Kerja',
  },
];

//list statis dummy bayar pajak
export const mockTaxBills: Record<string, TaxBill> = {
  '3518042508930002': {
    nik: '3518042508930002',
    nop: '35.18.040.005.012-0089.0',
    taxpayerName: 'R. YOON',
    address: 'RT 02 / RW 01, Dusun Balonggebang Krajan',
    landArea: 240,
    buildingArea: 95,
    year: 2026,
    taxAmount: 85000,
    penaltyAmount: 0,
    totalAmount: 85000,
    isPaid: false,
  },
  '3518041102850001': {
    nik: '3518041102850001',
    nop: '35.18.040.005.014-0012.0',
    taxpayerName: 'SITI AMINAH',
    address: 'RT 01 / RW 02, Dusun Gebang Kulon',
    landArea: 180,
    buildingArea: 72,
    year: 2026,
    taxAmount: 62000,
    penaltyAmount: 0,
    totalAmount: 62000,
    isPaid: true,
    paymentDate: '15 Okt 2026',
    receiptNumber: 'BPD-PBB-20261015-88371',
  },
};

//list statis dummy kegiatan desa
export const mockKegiatanList: VillageActivity[] = [
  {
    id: 1,
    slug: 'kerja-bakti-dusun-3',
    title: 'Kerja Bakti Dusun 3',
    dateTime: 'Minggu, 20 September 2026 - 07.00 WIB',
    location: 'Lapangan Dusun 3',
    dusun: 'Dusun Kedungdowo',
    category: 'Gotong Royong',
    status: 'akan_datang',
    description:
      'Kegiatan gotong royong warga untuk membersihkan area Lapangan Dusun 3, saluran drainase, serta pemangkasan dahan pohon demi kenyamanan dan kebersihan lingkungan bersama. Warga dimohon membawa peralatan kebersihan seperti sabit, cangkul, atau sapu lidi.',
    organizer: 'Pemerintah Desa & Karang Taruna Dusun 3',
  },
  {
    id: 2,
    slug: 'posyandu-balita-lansia-krajan',
    title: 'Posyandu Balita & Lansia Dusun Krajan',
    dateTime: 'Kamis, 12 November 2026 - 08.00 WIB',
    location: 'Poskesdes Balonggebang Krajan',
    dusun: 'Dusun Balonggebang Krajan',
    category: 'Kesehatan',
    status: 'akan_datang',
    description:
      'Pelayanan pemeriksaan tumbuh kembang balita, penimbangan berat badan, cek tekanan darah lansia, serta pemberian makanan tambahan (PMT) bergizi oleh kader Posyandu dan Bidan Desa.',
    organizer: 'TP PKK & Kader Posyandu Desa Balonggebang',
  },
  {
    id: 3,
    slug: 'pelatihan-pemasaran-digital-umkm',
    title: 'Pelatihan Pemasaran Digital UMKM Warga',
    dateTime: 'Rabu, 18 November 2026 - 09.00 WIB',
    location: 'Balai Pertemuan Desa Balonggebang',
    dusun: 'Dusun Balonggebang Krajan',
    category: 'Pemberdayaan',
    status: 'akan_datang',
    description:
      'Bimbingan teknis gratis bagi pelaku UMKM desa mengenai cara memfoto produk dengan HP, membuat katalog WhatsApp Business, serta mendaftarkan produk ke Portal Resmi Desa Balonggebang.',
    organizer: 'BUMDes & Tim Penggerak Ekonomi Desa',
  },
  {
    id: 4,
    slug: 'musyawarah-desa-rkpdes-2026',
    title: 'Musyawarah Desa Penyusunan RKPDes',
    dateTime: 'Senin, 19 Oktober 2026 - 19.30 WIB',
    location: 'Pendopo Balai Desa Balonggebang',
    dusun: 'Dusun Balonggebang Krajan',
    category: 'Pemerintahan',
    status: 'selesai',
    description:
      'Rapat terbuka bersama BPD, tokoh masyarakat, dan perwakilan RT/RW se-Desa Balonggebang untuk menyepakati prioritas pembangunan infrastruktur dan program ketahanan pangan.',
    organizer: 'Pemerintah Desa & BPD Balonggebang',
  },
];

