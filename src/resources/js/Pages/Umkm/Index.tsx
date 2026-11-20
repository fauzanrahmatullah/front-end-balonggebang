import React, { useState } from 'react';
import { Search, MapPin, PlusCircle, ExternalLink, X, Store } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo, UmkmProduct } from '@/src/types/village';
import { mockUmkmList, mockDusunList } from '@/src/data/mockData';

export interface UmkmIndexProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  umkmList?: UmkmProduct[];
  dusunList?: string[];
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenAjuanUmkm?: () => void;
  onOpenLoginModal?: () => void;
}

export const UmkmIndex: React.FC<UmkmIndexProps> = ({
  auth,
  villageInfo,
  umkmList = mockUmkmList,
  dusunList = mockDusunList,
  onNavigateTab,
  onOpenAjuanUmkm,
  onOpenLoginModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDusun, setSelectedDusun] = useState('Semua Dusun');
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
  const [selectedProduct, setSelectedProduct] = useState<UmkmProduct | null>(null);

  // Filter products by search, dusun, category
  const filteredProducts = umkmList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDusun =
      selectedDusun === 'Semua Dusun' || item.dusun === selectedDusun;

    const matchesCategory =
      selectedCategory === 'Semua Kategori' || item.category === selectedCategory;

    return matchesSearch && matchesDusun && matchesCategory;
  });

  return (
    <VillageAppLayout
      activeTab="umkm"
      title="Katalog UMKM"
      subtitle="Produk Unggulan Warga Desa Balonggebang"
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLoginModal}
    >
      <div className="space-y-4">
        {/* TITLE HEADING - Matches Design Screenshot */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Katalog UMKM
          </h2>
          <button
            type="button"
            onClick={onOpenAjuanUmkm}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md active:scale-95 transition-all"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            <span>Daftar Usaha</span>
          </button>
        </div>

        {/* SEARCH BAR - Touch-Friendly, min-h-[50px] */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari Produk atau UMKM Desa..."
            aria-label="Cari Produk atau UMKM Desa"
            className="w-full min-h-[50px] pl-4 pr-12 rounded-xl bg-white text-slate-900 placeholder-slate-500 text-base font-medium shadow-md focus:outline-none focus:ring-4 focus:ring-amber-400/60 transition-all border border-slate-200"
          />
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-700">
            <Search className="w-6 h-6 stroke-[2.2]" />
          </div>
        </div>

        {/* DUSUN FILTER CHIPS - Ergonomic horizontal scroll with fixed clean names */}
        <div className="flex gap-2 overflow-x-auto pb-1 pt-1 -mx-4 px-4 scrollbar-none">
          {dusunList.map((dusun) => {
            const isSelected = selectedDusun === dusun;
            const label = dusun === 'Semua Dusun' ? 'Semua' : dusun.replace('Dusun ', '');
            return (
              <button
                key={dusun}
                type="button"
                onClick={() => setSelectedDusun(dusun)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs md:text-sm font-bold whitespace-nowrap transition-all active:scale-95 border focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                  isSelected
                    ? 'bg-slate-300 text-slate-950 border-white shadow-md'
                    : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* 2-COLUMN PRODUCT GRID - Matches Design Screenshot with Clean Cards */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200 flex flex-col justify-between cursor-pointer hover:shadow-2xl transition-all active:scale-98 group"
              >
                {/* Product Image */}
                <div className="h-32 w-full bg-[#0C1733] relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 bg-slate-900/90 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/30">
                    {product.category}
                  </span>
                </div>

                {/* Details */}
                <div className="p-3 bg-white text-slate-900 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm md:text-base text-slate-900 line-clamp-2 leading-tight group-hover:text-blue-900 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-amber-600 font-extrabold text-sm md:text-base mt-1">
                      Rp {product.price.toLocaleString('id-ID')}
                    </p>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                    <span className="truncate flex items-center gap-1 font-medium max-w-[95px]">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      {product.dusun.replace('Dusun ', '')}
                    </span>
                    <span className="text-blue-700 font-bold group-hover:underline">
                      Beli
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-400 space-y-3">
              <Store className="w-10 h-10 mx-auto text-slate-600" />
              <p className="text-sm">Tidak ada produk ditemukan untuk kriteria ini.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDusun('Semua Dusun');
                }}
                className="text-xs text-amber-400 underline font-bold"
              >
                Reset Filter Pencarian
              </button>
            </div>
          )}
        </div>

        {/* BOTTOM REGISTER BANNER */}
        <div className="mt-4 p-4 rounded-2xl bg-[#0E1B38] border border-blue-500/25 flex items-center justify-between gap-3 shadow-md">
          <div className="space-y-0.5">
            <h4 className="text-xs md:text-sm font-extrabold text-amber-400 uppercase">
              Punya Usaha di Balonggebang?
            </h4>
            <p className="text-xs text-slate-300">
              Daftarkan gratis untuk dipromosikan ke seluruh warga desa.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAjuanUmkm}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs whitespace-nowrap active:scale-95 transition-all shrink-0"
          >
            Daftar Sekarang
          </button>
        </div>
      </div>

      {/* DETAIL PRODUCT MODAL WITH WHATSAPP DIRECT LINK */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm bg-[#0E1A36] border border-blue-500/40 rounded-2xl overflow-hidden text-white space-y-4 shadow-2xl max-h-[90vh] flex flex-col">
            {/* Modal Image Header */}
            <div className="relative h-48 w-full bg-slate-900 shrink-0">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tutup Detail Produk"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-3 bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-md shadow-md">
                {selectedProduct.category}
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1">
              <div>
                <h3 className="text-lg font-bold text-white leading-tight">
                  {selectedProduct.name}
                </h3>
                <p className="text-amber-400 font-mono font-extrabold text-xl mt-1">
                  Rp {selectedProduct.price.toLocaleString('id-ID')}
                </p>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-xl space-y-1.5 text-xs">
                <p className="text-slate-300">
                  👤 <strong>Pemilik Usaha:</strong> {selectedProduct.ownerName}
                </p>
                <p className="text-slate-300">
                  📍 <strong>Lokasi:</strong> {selectedProduct.dusun}, Balonggebang
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Deskripsi Produk
                </h4>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>
            </div>

            {/* Modal Action CTA */}
            <div className="p-4 bg-slate-950/80 border-t border-slate-800 space-y-2 shrink-0">
              <a
                href={`https://wa.me/${selectedProduct.whatsapp}?text=Halo%20${encodeURIComponent(
                  selectedProduct.ownerName
                )},%20saya%20tertarik%20membeli%20produk%20"${encodeURIComponent(
                  selectedProduct.name
                )}"%20yang%20ada%20di%20Portal%20Desa%20Balonggebang.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg"
              >
                <span>Pesan Langsung via WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="w-full min-h-[44px] rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-all"
              >
                Kembali ke Katalog
              </button>
            </div>
          </div>
        </div>
      )}
    </VillageAppLayout>
  );
};
export default UmkmIndex;
