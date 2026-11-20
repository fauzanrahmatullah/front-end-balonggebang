export type ApplicationStatus = 'diterima' | 'diproses' | 'ditolak';

export interface VillageUser {
  id: number;
  name: string;
  nik: string;
  avatar?: string;
  phone: string;
  dusun: string;
  rt: string;
  rw: string;
  isVerified: boolean;
}

export interface VillageInfo {
  name: string;
  subdistrict: string; // Kecamatan Gondang
  district: string;    // Kabupaten Nganjuk
  province: string;    // Jawa Timur
  postalCode: string;
  phone: string;
  email: string;
  address: string;
}

export interface QuickServiceItem {
  id: string;
  title: string;
  iconName: string;
  badge?: string;
  actionUrl: string;
}

export interface UmkmProduct {
  id: number;
  name: string;
  ownerName: string;
  price: number;
  dusun: string;
  category: 'Kuliner' | 'Kerajinan' | 'Pertanian' | 'Jasa' | 'Olahan';
  image: string;
  description: string;
  whatsapp: string;
  isFeatured?: boolean;
}

export interface ServiceApplication {
  id: string;
  trackingNumber: string;
  type: string; // e.g. "Surat Keterangan Usaha", "Pengajuan UMKM", "Pembayaran Pajak PBB"
  date: string;
  status: ApplicationStatus;
  statusLabel: string;
  notes?: string;
  applicantName?: string;
  rejectReason?: string;
  estimatedCompletion?: string;
  pdfDownloadUrl?: string;
}

export interface TaxBill {
  nik: string;
  nop: string; // Nomor Objek Pajak
  taxpayerName: string;
  address: string;
  landArea: number;
  buildingArea: number;
  year: number;
  taxAmount: number;
  penaltyAmount: number;
  totalAmount: number;
  isPaid: boolean;
  paymentDate?: string;
  receiptNumber?: string;
}

export type ActivityStatus = 'akan_datang' | 'selesai';

export interface VillageActivity {
  id: number;
  slug: string;
  title: string;
  dateTime: string;
  location: string;
  dusun: string;
  category: string;
  status: ActivityStatus;
  image?: string;
  description: string;
  organizer: string;
}

