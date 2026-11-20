import React, { ReactNode } from 'react';
import { Home, Grid, Store, User as UserIcon, ArrowLeft } from 'lucide-react';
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
  activeTab = 'beranda',
  title,
  subtitle,
  showBack = false,
  onBack,
  auth,
  villageInfo = {
    name: 'Desa Balonggebang',
    subdistrict: 'Kecamatan Gondang',
    district: 'Nganjuk',
    province: 'Jawa Timur',
    postalCode: '64451',
    phone: '0812-3456-7890',
    email: '',
    address: '',
  },
  onNavigate,
  onOpenLoginModal,
}) => {
  const handleTabClick = (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => {
    if (onNavigate) {
      onNavigate(tab);
    }
  };

  return (
    <div className="min-h-screen bg-[#070E1E] text-slate-100 flex flex-col font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* Background ambient gradient with high contrast */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-[#102447] via-[#0A162D] to-transparent opacity-90" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full" />
      </div>

      {/* Main Container - Mobile First (default 100% width, centered on tablet/desktop) */}
      <div className="relative z-10 w-full max-w-md mx-auto flex-1 flex flex-col pb-28 md:max-w-xl lg:max-w-2xl transition-all">
        {/* Top Header / App Bar */}
        <header className="sticky top-0 z-30 bg-[#070E1E]/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 flex items-center justify-between gap-2 shadow-sm">
          {showBack ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                aria-label="Kembali ke halaman sebelumnya"
                className="w-12 h-12 rounded-xl bg-slate-800/90 hover:bg-slate-700 active:scale-95 border border-slate-700/80 flex items-center justify-center text-white transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
              </button>
              <div>
                <h1 className="text-lg md:text-xl font-bold tracking-tight text-white uppercase leading-tight line-clamp-1">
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
                <div className="text-[13px] md:text-sm font-extrabold tracking-wider text-white uppercase leading-tight truncate">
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
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 hover:border-amber-400/50 transition-all text-left focus:outline-none focus:ring-2 focus:ring-amber-400"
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
                <span className="hidden sm:inline text-xs font-bold text-white max-w-[80px] truncate">
                  {auth.user.name}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenLoginModal}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-700/80 hover:bg-slate-600 active:scale-95 text-white font-semibold text-sm border border-slate-600/80 shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 flex items-center justify-center"
              >
                Masuk
              </button>
            )}
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 w-full px-4 pt-4 pb-6">{children}</main>

        {/* Bottom Navigation - Ergonomically designed for Thumb Reach (Touch Target >= 48px) */}
        <nav
          aria-label="Navigasi Utama Aplikasi"
          className="fixed bottom-0 inset-x-0 z-40 bg-[#060C1A]/95 backdrop-blur-lg border-t border-slate-800/90 shadow-[0_-8px_30px_rgba(0,0,0,0.6)]"
        >
          <div className="max-w-md md:max-w-xl lg:max-w-2xl mx-auto px-3 py-2 flex items-center justify-around">
            {/* Tab: Beranda */}
            <button
              type="button"
              onClick={() => handleTabClick('beranda')}
              className={`flex flex-col items-center justify-center min-w-[64px] min-h-[52px] py-1 px-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 active:scale-95 ${
                activeTab === 'beranda'
                  ? 'text-amber-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              <div className="relative">
                <Home
                  className={`w-6 h-6 stroke-[2.2] transition-transform ${
                    activeTab === 'beranda' ? 'scale-110 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' : ''
                  }`}
                />
                {activeTab === 'beranda' && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-amber-400 rounded-full" />
                )}
              </div>
              <span className="text-[11px] md:text-xs mt-1 tracking-tight">Beranda</span>
            </button>

            {/* Tab: Layanan (3 Fitur Ajuan) */}
            <button
              type="button"
              onClick={() => handleTabClick('layanan')}
              className={`flex flex-col items-center justify-center min-w-[64px] min-h-[52px] py-1 px-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 active:scale-95 ${
                activeTab === 'layanan'
                  ? 'text-amber-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              <div className="relative">
                <Grid
                  className={`w-6 h-6 stroke-[2.2] transition-transform ${
                    activeTab === 'layanan' ? 'scale-110 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' : ''
                  }`}
                />
                {activeTab === 'layanan' && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-amber-400 rounded-full" />
                )}
              </div>
              <span className="text-[11px] md:text-xs mt-1 tracking-tight">Layanan</span>
            </button>

            {/* Tab: UMKM */}
            <button
              type="button"
              onClick={() => handleTabClick('umkm')}
              className={`flex flex-col items-center justify-center min-w-[64px] min-h-[52px] py-1 px-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 active:scale-95 ${
                activeTab === 'umkm'
                  ? 'text-amber-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              <div className="relative">
                <Store
                  className={`w-6 h-6 stroke-[2.2] transition-transform ${
                    activeTab === 'umkm' ? 'scale-110 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' : ''
                  }`}
                />
                {activeTab === 'umkm' && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-amber-400 rounded-full" />
                )}
              </div>
              <span className="text-[11px] md:text-xs mt-1 tracking-tight">UMKM</span>
            </button>

            {/* Tab: Akun */}
            <button
              type="button"
              onClick={() => handleTabClick('akun')}
              className={`flex flex-col items-center justify-center min-w-[64px] min-h-[52px] py-1 px-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 active:scale-95 ${
                activeTab === 'akun'
                  ? 'text-amber-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              <div className="relative">
                <UserIcon
                  className={`w-6 h-6 stroke-[2.2] transition-transform ${
                    activeTab === 'akun' ? 'scale-110 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' : ''
                  }`}
                />
                {activeTab === 'akun' && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-amber-400 rounded-full" />
                )}
              </div>
              <span className="text-[11px] md:text-xs mt-1 tracking-tight">Akun</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};
