import React, { useState } from 'react';
import { Calendar, MapPin, Image as ImageIcon } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo, VillageActivity } from '@/src/types/village';
import { mockKegiatanList } from '@/src/data/mockData';

export interface KegiatanDetailProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  kegiatan?: VillageActivity;
  onBackToList?: () => void;
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenLoginModal?: () => void;
}

export const KegiatanDetail: React.FC<KegiatanDetailProps> = ({
  auth,
  villageInfo,
  kegiatan = mockKegiatanList[0],
  onBackToList,
  onNavigateTab,
  onOpenLoginModal,
}) => {
  const [imageError, setImageError] = useState(false);

  const handleBack = () => {
    if (onBackToList) {
      onBackToList();
    } else if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    }
  };

  return (
    <VillageAppLayout
      activeTab="beranda"
      title="Detail Kegiatan"
      showBack={true}
      onBack={handleBack}
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLoginModal}
    >
      <article className="space-y-6 pt-2">
        {/* Foto Kegiatan */}
        <div className="relative aspect-[4/3] w-full rounded-2xl border border-slate-500/40 bg-gradient-to-br from-slate-600/35 to-slate-800/45 backdrop-blur-md overflow-hidden shadow-xl flex items-center justify-center">
          {kegiatan.image && !imageError ? (
            <img
              src={kegiatan.image}
              alt={kegiatan.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-slate-200 px-4 text-center">
              <ImageIcon className="w-9 h-9 text-slate-300/80 stroke-[1.75]" />
              <span className="text-base font-medium tracking-wide">Foto Kegiatan</span>
            </div>
          )}
        </div>

        {/* Judul & Info Jadwal/Lokasi */}
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug">
            {kegiatan.title}
          </h2>

          <div className="space-y-3">
            <div className="flex items-start gap-3.5">
              <Calendar className="w-6 h-6 text-amber-400 shrink-0 mt-0.5 stroke-[2.2]" />
              <span className="text-base text-slate-100 font-medium leading-snug">
                {kegiatan.dateTime}
              </span>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="w-6 h-6 text-amber-400 shrink-0 mt-0.5 stroke-[2.2]" />
              <span className="text-base text-slate-100 font-medium leading-snug">
                {kegiatan.location}
              </span>
            </div>
          </div>

          <p className="text-base text-slate-200 leading-relaxed pt-1 whitespace-pre-line">
            {kegiatan.description}
          </p>
        </div>

        {/* Tombol Kembali ke Daftar Kegiatan (Thumb-Zone >= 48px) */}
        <div className="pt-4 pb-2">
          <button
            type="button"
            onClick={handleBack}
            className="w-full min-h-[50px] px-5 py-3 rounded-full border border-slate-300/60 bg-slate-800/40 hover:bg-slate-700/60 active:scale-[0.98] text-white font-bold text-base transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            Kembali ke Daftar Kegiatan
          </button>
        </div>
      </article>
    </VillageAppLayout>
  );
};

export default KegiatanDetail;
