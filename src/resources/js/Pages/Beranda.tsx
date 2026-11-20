import React, { useState } from 'react';
import { Search, Info, Store, Calendar, ArrowRight, PhoneCall, MapPin } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageInfo, VillageUser, UmkmProduct } from '@/src/types/village';

export interface BerandaProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  featuredUmkm: UmkmProduct[];
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenService?: (serviceType: 'surat' | 'umkm' | 'pajak') => void;
  onSelectProduct?: (product: UmkmProduct) => void;
  onOpenLoginModal?: () => void;
  onOpenKegiatan?: () => void;
}

export const Beranda: React.FC<BerandaProps> = ({
  auth,
  villageInfo,
  featuredUmkm = [],
  onNavigateTab,
  onOpenService,
  onSelectProduct,
  onOpenLoginModal,
  onOpenKegiatan,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const filteredUmkm = featuredUmkm.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.dusun.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <VillageAppLayout
      activeTab="beranda"
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLoginModal}
    >
      <div className="space-y-6">
        {/* HERO CARD - Matches Design Screenshot with Crisp Mobile Ergonomics */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#122347] via-[#101F3E] to-[#0D1A33] border border-blue-500/25 p-5 md:p-6 shadow-xl">
          {/* Subtle glow highlight */}
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-44 h-44 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Badge Selamat Datang */}
          <span className="inline-block text-xs md:text-sm font-extrabold uppercase tracking-wider text-amber-400 mb-2">
            Selamat Datang
          </span>

          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight mb-2">
            Website Resmi Desa Balonggebang
          </h2>

          <p className="text-slate-200 text-sm md:text-base leading-relaxed mb-5">
            Informasi desa, UMKM warga, dan layanan administrasi mandiri dalam satu portal.
          </p>

          {/* Search Box - Touch-Friendly, min-h-[48px], text-base to prevent mobile safari zoom */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari Informasi Desa, Surat, atau UMKM..."
              aria-label="Cari Informasi Desa"
              className="w-full min-h-[50px] pl-4 pr-12 rounded-xl bg-white text-slate-900 placeholder-slate-500 text-base font-medium shadow-md focus:outline-none focus:ring-4 focus:ring-amber-400/60 transition-all border border-slate-200"
            />
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-700">
              <Search className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>
        </section>

        {/* 3 QUICK NAV BUTTONS - Profile Desa, UMKM, Kegiatan */}
        <section aria-label="Menu Pintas Desa" className="grid grid-cols-3 gap-3">
          {/* Profile Desa Button */}
          <button
            type="button"
            onClick={() => setShowProfileModal(true)}
            className="flex flex-col items-center justify-center min-h-[96px] p-3 rounded-2xl bg-[#142345]/90 hover:bg-[#1a2e5c] active:scale-95 border border-slate-700/80 shadow-md transition-all text-center focus:outline-none focus:ring-2 focus:ring-amber-400 group"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center text-white group-hover:text-amber-400 group-hover:bg-slate-800 transition-colors mb-2">
              <Info className="w-7 h-7 stroke-[2.2]" />
            </div>
            <span className="text-xs md:text-sm font-semibold text-slate-100 leading-tight">
              Profil Desa
            </span>
          </button>

          {/* UMKM Button */}
          <button
            type="button"
            onClick={() => onNavigateTab && onNavigateTab('umkm')}
            className="flex flex-col items-center justify-center min-h-[96px] p-3 rounded-2xl bg-[#142345]/90 hover:bg-[#1a2e5c] active:scale-95 border border-slate-700/80 shadow-md transition-all text-center focus:outline-none focus:ring-2 focus:ring-amber-400 group"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center text-white group-hover:text-amber-400 group-hover:bg-slate-800 transition-colors mb-2">
              <Store className="w-7 h-7 stroke-[2.2]" />
            </div>
            <span className="text-xs md:text-sm font-semibold text-slate-100 leading-tight">
              UMKM
            </span>
          </button>

          {/* Kegiatan Button */}
          <button
            type="button"
            onClick={() => onOpenKegiatan && onOpenKegiatan()}
            className="flex flex-col items-center justify-center min-h-[96px] p-3 rounded-2xl bg-[#142345]/90 hover:bg-[#1a2e5c] active:scale-95 border border-slate-700/80 shadow-md transition-all text-center focus:outline-none focus:ring-2 focus:ring-amber-400 group"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center text-white group-hover:text-amber-400 group-hover:bg-slate-800 transition-colors mb-2">
              <Calendar className="w-7 h-7 stroke-[2.2]" />
            </div>
            <span className="text-xs md:text-sm font-semibold text-slate-100 leading-tight">
              Kegiatan
            </span>
          </button>
        </section>

        {/* QUICK SERVICE CTA STRIP (Ajuan Surat, Bayar Pajak, Daftarkan UMKM) */}
        <section className="bg-gradient-to-r from-blue-950/70 to-slate-900/90 rounded-2xl p-4 border border-blue-500/20 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-amber-400 uppercase tracking-wide">
              Layanan Mandiri Warga
            </span>
            <button
              type="button"
              onClick={() => onNavigateTab && onNavigateTab('layanan')}
              className="text-xs font-semibold text-blue-300 hover:text-white flex items-center gap-1"
            >
              Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onOpenService && onOpenService('surat')}
              className="min-h-[46px] px-2 py-2 rounded-xl bg-blue-600/30 hover:bg-blue-600/40 border border-blue-400/30 text-white font-medium text-xs text-center active:scale-95 transition-all"
            >
              Ajukan Surat
            </button>
            <button
              type="button"
              onClick={() => onOpenService && onOpenService('pajak')}
              className="min-h-[46px] px-2 py-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/40 border border-emerald-400/30 text-white font-medium text-xs text-center active:scale-95 transition-all"
            >
              Cek Pajak NIK
            </button>
            <button
              type="button"
              onClick={() => onOpenService && onOpenService('umkm')}
              className="min-h-[46px] px-2 py-2 rounded-xl bg-amber-600/30 hover:bg-amber-600/40 border border-amber-400/30 text-white font-medium text-xs text-center active:scale-95 transition-all"
            >
              Daftar UMKM
            </button>
          </div>
        </section>

        {/* UMKM PILIHAN SECTION - Carousel/Grid as requested in Design */}
        <section aria-labelledby="umkm-pilihan-heading">
          <div className="flex items-center justify-between mb-3">
            <h3
              id="umkm-pilihan-heading"
              className="text-lg md:text-xl font-extrabold text-amber-400 tracking-tight"
            >
              UMKM Pilihan
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab && onNavigateTab('umkm')}
              className="text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 min-h-[40px] px-2"
            >
              Lihat semua <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Horizontal Scroller for mobile thumb swipe with snap */}
          <div className="flex gap-3 overflow-x-auto pb-3 pt-1 -mx-4 px-4 scrollbar-none snap-x snap-mandatory">
            {filteredUmkm.length > 0 ? (
              filteredUmkm.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct && onSelectProduct(product)}
                  className="w-[185px] md:w-[210px] shrink-0 snap-start bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200 cursor-pointer hover:shadow-xl transition-all active:scale-98 flex flex-col group"
                >
                  {/* Image container */}
                  <div className="h-28 w-full bg-[#0E1A36] relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute top-2 left-2 bg-blue-900/90 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/40">
                      {product.category}
                    </span>
                  </div>

                  {/* Info card */}
                  <div className="p-3 bg-white text-slate-900 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-sm md:text-base text-slate-900 line-clamp-2 leading-tight mb-1 group-hover:text-blue-900 transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-amber-600 font-extrabold text-sm md:text-base">
                        Rp {product.price.toLocaleString('id-ID')}
                      </p>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                      <span className="truncate max-w-[100px] flex items-center gap-1 font-medium">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        {product.dusun.replace('Dusun ', '')}
                      </span>
                      <span className="text-blue-700 font-bold">Detail</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full p-6 text-center text-slate-400 bg-slate-800/40 rounded-xl border border-slate-700/50">
                Tidak ada produk UMKM yang cocok dengan pencarian "{searchQuery}".
              </div>
            )}
          </div>
        </section>

        {/* INFORMASI BALAI DESA & PENGUMUMAN */}
        <section className="rounded-2xl bg-[#0F1D3B]/90 border border-slate-800 p-4 text-slate-200 text-xs md:text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-400 uppercase tracking-wide">
            <Info className="w-4 h-4" /> Balai Desa Balonggebang
          </div>
          <p className="text-slate-300 leading-relaxed">
            Jam Pelayanan Administrasi: <strong>Senin - Jumat (08.00 - 15.00 WIB)</strong>. Layanan online dapat diajukan 24 jam melalui portal ini.
          </p>
          <div className="pt-2 flex items-center gap-3">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold text-xs active:scale-95 transition-all shadow-sm"
            >
              <PhoneCall className="w-3.5 h-3.5" /> WhatsApp Balai Desa
            </a>
          </div>
        </section>
      </div>

      {/* MODAL PROFIL DESA */}
      {showProfileModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div className="w-full max-w-md bg-[#0D1B36] border border-blue-500/30 rounded-2xl p-5 text-white max-h-[85vh] overflow-y-auto space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h3 className="text-lg font-bold text-amber-400">Profil Desa Balonggebang</h3>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-200 leading-relaxed">
              <p>
                <strong>Desa Balonggebang</strong> adalah salah satu desa di wilayah Kecamatan Gondang, Kabupaten Nganjuk, Jawa Timur. Terkenal dengan potensi pertanian bawang merah, padi, serta geliat UMKM makanan khas dan kerajinan bambu.
              </p>
              <div className="p-3 bg-slate-800/80 rounded-xl space-y-1.5 text-xs">
                <p>📍 <strong>Kecamatan:</strong> Gondang</p>
                <p>📍 <strong>Kabupaten:</strong> Nganjuk, Jawa Timur</p>
                <p>📮 <strong>Kode Pos:</strong> 64451</p>
                <p>🌾 <strong>Dusun Wilayah:</strong> Dusun Krajan, Gebang Kulon, Kedungdowo, Sukorejo</p>
                <p>🏛 <strong>Kepala Desa:</strong> H. Mochamad Suwarto</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowProfileModal(false)}
              className="w-full min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all"
            >
              Tutup Profil
            </button>
          </div>
        </div>
      )}
    </VillageAppLayout>
  );
};
export default Beranda;
