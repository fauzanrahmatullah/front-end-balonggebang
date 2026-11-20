import React, { useState } from 'react';
import { FileText, CreditCard, Store, ChevronRight, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo } from '@/src/types/village';
import { AjuanSurat } from './AjuanSurat';
import { BayarPajak } from './BayarPajak';
import { AjuanUmkm } from './AjuanUmkm';

export interface LayananIndexProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  initialService?: 'menu' | 'surat' | 'pajak' | 'umkm';
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenLoginModal?: () => void;
}

export const LayananIndex: React.FC<LayananIndexProps> = ({
  auth,
  villageInfo,
  initialService = 'menu',
  onNavigateTab,
  onOpenLoginModal,
}) => {
  const [activeService, setActiveService] = useState<'menu' | 'surat' | 'pajak' | 'umkm'>(initialService);

  // If a subservice is opened, render that subcomponent with back button returning to menu
  if (activeService === 'surat') {
    return (
      <AjuanSurat
        auth={auth}
        villageInfo={villageInfo}
        onBack={() => setActiveService('menu')}
        onNavigateTab={onNavigateTab}
        onOpenLoginModal={onOpenLoginModal}
      />
    );
  }

  if (activeService === 'pajak') {
    return (
      <BayarPajak
        auth={auth}
        villageInfo={villageInfo}
        onBack={() => setActiveService('menu')}
        onNavigateTab={onNavigateTab}
        onOpenLoginModal={onOpenLoginModal}
      />
    );
  }

  if (activeService === 'umkm') {
    return (
      <AjuanUmkm
        auth={auth}
        villageInfo={villageInfo}
        onBack={() => setActiveService('menu')}
        onNavigateTab={onNavigateTab}
        onOpenLoginModal={onOpenLoginModal}
      />
    );
  }

  return (
    <VillageAppLayout
      activeTab="layanan"
      title="Layanan Desa"
      subtitle="Portal Pelayanan Administrasi & Warga"
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLoginModal}
    >
      <div className="space-y-5">
        {/* INFO NOTICE BANNER */}
        <section className="bg-gradient-to-r from-blue-900/60 to-slate-900/90 border border-blue-500/30 rounded-2xl p-5 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-400/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">
                Layanan Terpadu Desa Balonggebang
              </h2>
              <p className="text-xs md:text-sm text-slate-300 mt-1 leading-relaxed">
                Warga kini dapat mengajukan permohonan surat dinas, cek & bayar pajak bumi bangunan via NIK, serta mendaftarkan produk UMKM secara mandiri dari smartphone tanpa antre.
              </p>
            </div>
          </div>
        </section>

        {/* 3 PRIMARY SERVICE TILES - Sized for thumb reach (min 80px touch block) */}
        <section aria-label="Daftar 3 Layanan Utama" className="space-y-3">
          {/* SERVICE 1: AJUAN SURAT */}
          <button
            type="button"
            onClick={() => setActiveService('surat')}
            className="w-full text-left p-4 rounded-2xl bg-[#11203E] hover:bg-[#162A52] border border-blue-500/20 shadow-md transition-all active:scale-98 flex items-center justify-between group focus:outline-none focus:ring-4 focus:ring-amber-400/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-blue-600/30 text-blue-300 group-hover:text-amber-400 group-hover:bg-blue-600/40 transition-colors flex items-center justify-center border border-blue-400/30 shrink-0">
                <FileText className="w-7 h-7 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-white group-hover:text-amber-400 transition-colors">
                    Ajuan Surat
                  </h3>
                  <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-400/30">
                    Online
                  </span>
                </div>
                <p className="text-xs md:text-sm text-slate-300 mt-0.5 leading-snug">
                  SKU, SKTM, Domisili, Pengantar SKCK, Kelahiran, dll.
                </p>
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-300 group-hover:text-amber-400 shrink-0">
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </button>

          {/* SERVICE 2: BAYAR PAJAK VIA NIK */}
          <button
            type="button"
            onClick={() => setActiveService('pajak')}
            className="w-full text-left p-4 rounded-2xl bg-[#11203E] hover:bg-[#162A52] border border-emerald-500/20 shadow-md transition-all active:scale-98 flex items-center justify-between group focus:outline-none focus:ring-4 focus:ring-amber-400/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-emerald-600/30 text-emerald-300 group-hover:text-amber-400 group-hover:bg-emerald-600/40 transition-colors flex items-center justify-center border border-emerald-400/30 shrink-0">
                <CreditCard className="w-7 h-7 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-white group-hover:text-amber-400 transition-colors">
                    Bayar Pajak via NIK
                  </h3>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
                    PBB-P2
                  </span>
                </div>
                <p className="text-xs md:text-sm text-slate-300 mt-0.5 leading-snug">
                  Cek NOP & rincian tagihan PBB langsung bayar via QRIS / VA.
                </p>
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-300 group-hover:text-amber-400 shrink-0">
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </button>

          {/* SERVICE 3: AJUAN UMKM PENDUDUK DESA */}
          <button
            type="button"
            onClick={() => setActiveService('umkm')}
            className="w-full text-left p-4 rounded-2xl bg-[#11203E] hover:bg-[#162A52] border border-amber-500/20 shadow-md transition-all active:scale-98 flex items-center justify-between group focus:outline-none focus:ring-4 focus:ring-amber-400/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-amber-600/30 text-amber-300 group-hover:text-amber-300 group-hover:bg-amber-600/40 transition-colors flex items-center justify-center border border-amber-400/30 shrink-0">
                <Store className="w-7 h-7 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-white group-hover:text-amber-400 transition-colors">
                    Ajuan UMKM Penduduk Desa
                  </h3>
                  <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/30">
                    Gratis
                  </span>
                </div>
                <p className="text-xs md:text-sm text-slate-300 mt-0.5 leading-snug">
                  Daftarkan usaha Anda ke katalog resmi desa agar dikenal luas.
                </p>
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-300 group-hover:text-amber-400 shrink-0">
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </button>
        </section>

        {/* WORKFLOW GUIDE */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300 space-y-2.5">
          <p className="font-bold text-amber-400 uppercase tracking-wider text-[11px]">
            Alur Pelayanan Administrasi Desa:
          </p>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0">1</span>
            <span>Pilih jenis layanan & unggah berkas KTP/KK/Surat Pengantar.</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0">2</span>
            <span>Petugas balai desa memverifikasi kesesuaian data kependudukan.</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0">3</span>
            <span>Surat bertanda-tangan digital resmi dapat diunduh di menu Akun.</span>
          </div>
        </section>
      </div>
    </VillageAppLayout>
  );
};
export default LayananIndex;
