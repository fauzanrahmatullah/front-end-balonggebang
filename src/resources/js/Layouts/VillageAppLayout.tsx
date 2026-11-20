import React, { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { VillageEmblem } from '@/src/components/VillageEmblem';
import { VillageUser, VillageInfo } from '@/src/types/village';

export interface VillageAppLayoutProps {
  children: ReactNode;
  activeTab?: 'beranda' | 'layanan' | 'umkm' | 'akun';
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  onNavigate?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenLoginModal?: () => void;
}

export const VillageAppLayout: React.FC<VillageAppLayoutProps> = ({
  children,
  title,
  subtitle,
  showBack = false,
  onBack,
  auth,
  onNavigate,
  onOpenLoginModal,
}) => {
  const handleTabClick = (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => {
    if (onNavigate) {
      onNavigate(tab);
    }
  };

  return (
    <div className="min-h-screen md:min-h-0 bg-[#070E1E] md:bg-transparent text-slate-100 flex flex-col font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* Background ambient gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-[#102447] via-[#0A162D] to-transparent opacity-90" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full" />
      </div>

      {/* Main Container - Full width mengikuti wrapper App.tsx */}
      <div className="relative z-10 w-full flex-1 flex flex-col transition-all">
        {/* Top Header / Sub-Header Bar (Sticky di Mobile, Banner Rapi di Desktop) */}
        <header className="sticky top-0 md:static z-30 bg-[#070E1E]/90 md:bg-[#0B152B]/60 backdrop-blur-md border-b md:border border-slate-800/80 md:rounded-2xl px-4 md:px-6 py-3 md:py-4 md:mb-6 flex items-center justify-between gap-2 shadow-sm">
          {showBack ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                aria-label="Kembali ke halaman sebelumnya"
                className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-slate-800/90 hover:bg-slate-700 active:scale-95 border border-slate-700/80 flex items-center justify-center text-white transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 stroke-[2.5]" />
              </button>
              <div>
                <h1 className="text-base md:text-xl font-bold tracking-tight text-white uppercase leading-tight line-clamp-1">
                  {title || 'Portal Desa Balonggebang'}
                </h1>
                {subtitle && (
                  <p className="text-xs text-slate-300 line-clamp-1">{subtitle}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 min-w-0">
              <VillageEmblem size={44} />
              <div className="min-w-0">
                <div className="text-[13px] md:text-base font-extrabold tracking-wider text-white uppercase leading-tight truncate">
                  PORTAL DESA BALONGGEBANG
                </div>
                <div className="text-[11px] md:text-xs font-medium text-slate-300 uppercase tracking-tight truncate">
                  Kec. Gondang, Nganjuk, Jawa Timur
                </div>
              </div>
            </div>
          )}

          {/* User Button / Login Action */}
          <div>
            {auth?.user ? (
              <button
                type="button"
                onClick={() => handleTabClick('akun')}
                aria-label="Profil Akun Anda"
                className="flex items-center gap-2 pl-2 pr-2.5 md:pr-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 hover:border-amber-400/50 transition-all text-left focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-700 border border-amber-400/80 shrink-0">
                  {auth.user.avatar ? (
                    <img
                      src={auth.user.avatar}
                      alt={auth.user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-amber-400 font-bold text-xs">
                      {auth.user.name.charAt(0)}
                    </div>
                  )}
                </div>
                <span className="hidden sm:inline text-xs font-bold text-white max-w-[120px] truncate">
                  {auth.user.name}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenLoginModal}
                className="min-h-[42px] md:min-h-[44px] px-4 md:px-5 py-2 rounded-xl bg-slate-700/80 hover:bg-slate-600 active:scale-95 text-white font-semibold text-sm border border-slate-600/80 shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 flex items-center justify-center"
              >
                Masuk
              </button>
            )}
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 w-full px-4 pt-4 pb-6 md:p-0">{children}</main>
      </div>
    </div>
  );
};