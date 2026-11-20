import React, { useState } from 'react';
import { Calendar, MapPin, Search, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo, VillageActivity } from '@/src/types/village';
import { mockKegiatanList } from '@/src/data/mockData';
import { filterKegiatanList, ActivityFilterStatus } from '@/src/utils/kegiatanFilter';

export interface KegiatanIndexProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  kegiatanList?: VillageActivity[];
  onBack?: () => void;
  onSelectKegiatan?: (kegiatan: VillageActivity) => void;
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenLoginModal?: () => void;
}

export const KegiatanIndex: React.FC<KegiatanIndexProps> = ({
  auth,
  villageInfo,
  kegiatanList = mockKegiatanList,
  onBack,
  onSelectKegiatan,
  onNavigateTab,
  onOpenLoginModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ActivityFilterStatus>('semua');
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const filteredActivities = filterKegiatanList(kegiatanList, searchQuery, statusFilter);

  const filterTabs: Array<{ value: ActivityFilterStatus; label: string }> = [
    { value: 'semua', label: 'Semua' },
    { value: 'akan_datang', label: 'Akan Datang' },
    { value: 'selesai', label: 'Selesai' },
  ];

  return (
    <VillageAppLayout
      activeTab="beranda"
      title="Kegiatan Desa"
      subtitle="Agenda & Dokumentasi Desa Balonggebang"
      showBack={true}
      onBack={onBack}
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLoginModal}
    >
      <div className="space-y-4">
        {/* Search Input - Mobile-First >=16px */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari Kegiatan atau Lokasi Dusun..."
            aria-label="Cari Kegiatan Desa"
            className="w-full min-h-[50px] pl-4 pr-12 rounded-xl bg-white text-slate-900 placeholder-slate-500 text-base font-medium shadow-md focus:outline-none focus:ring-4 focus:ring-amber-400/60 transition-all border border-slate-200"
          />
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-700">
            <Search className="w-6 h-6 stroke-[2.2]" />
          </div>
        </div>

        {/* Status Filter Chips (Touch Target >= 44px) */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {filterTabs.map((tab) => {
            const isSelected = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all active:scale-95 border focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Daftar Kegiatan */}
        <div className="space-y-3 pt-1">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((item) => {
              const hasImage = Boolean(item.image) && !failedImages[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectKegiatan && onSelectKegiatan(item)}
                  className="w-full text-left rounded-2xl bg-[#101F3E]/95 hover:bg-[#152850] active:scale-[0.99] border border-slate-700/80 p-4 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 space-y-3 group"
                >
                  {/* Header Card: Thumbnail + Judul + Status */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-20 h-20 rounded-xl border border-slate-500/40 bg-slate-700/40 overflow-hidden shrink-0 flex items-center justify-center">
                      {hasImage ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-7 h-7 text-slate-300/80" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${
                            item.status === 'akan_datang'
                              ? 'bg-amber-500/15 text-amber-300 border-amber-400/40'
                              : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                          }`}
                        >
                          {item.status === 'akan_datang' ? 'Akan Datang' : 'Selesai'}
                        </span>
                        <span className="text-xs font-medium text-slate-400">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-white leading-snug group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Jadwal & Lokasi */}
                  <div className="space-y-1.5 pt-1 border-t border-slate-800/80">
                    <div className="flex items-center gap-2.5 text-sm text-slate-200">
                      <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="font-medium">{item.dateTime}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 text-sm text-slate-200 min-w-0">
                        <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                        <span className="truncate font-medium">{item.location}</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-400 shrink-0">
                        Detail <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-300 space-y-3">
              <Calendar className="w-10 h-10 mx-auto text-slate-500" />
              <p className="text-base font-medium">
                Tidak ada kegiatan desa yang cocok dengan pencarian Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('semua');
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-sm transition-all"
              >
                Tampilkan Semua Kegiatan
              </button>
            </div>
          )}
        </div>
      </div>
    </VillageAppLayout>
  );
};

export default KegiatanIndex;
