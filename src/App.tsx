import React, { useState } from 'react';
import {
  Smartphone,
  Tablet,
  Maximize2,
  Sun,
  FileCode,
  CheckCircle2,
  Info,
  Layers,
} from 'lucide-react';
import {
  mockVillageInfo,
  mockUmkmList,
  mockApplications,
  mockDusunList,
  mockKegiatanList,
} from './data/mockData';
import { VillageUser, UmkmProduct, ServiceApplication, VillageActivity } from './types/village';
import { Beranda } from './resources/js/Pages/Beranda';
import { KegiatanIndex } from './resources/js/Pages/Kegiatan/Index';
import { KegiatanDetail } from './resources/js/Pages/Kegiatan/Detail';
import { LayananIndex } from './resources/js/Pages/Layanan/Index';
import { AjuanSurat } from './resources/js/Pages/Layanan/AjuanSurat';
import { BayarPajak } from './resources/js/Pages/Layanan/BayarPajak';
import { AjuanUmkm } from './resources/js/Pages/Layanan/AjuanUmkm';
import { UmkmIndex } from './resources/js/Pages/Umkm/Index';
import { Akun } from './resources/js/Pages/Akun/Index';
import { Login } from './resources/js/Pages/Auth/Login';
import { Register } from './resources/js/Pages/Auth/Register';
import { CodeViewerModal } from './components/CodeViewerModal';

export default function App() {
  // Navigation state
  const [activeTab, setActiveTab] = useState<'beranda' | 'layanan' | 'umkm' | 'akun'>('beranda');
  const [activeHomeView, setActiveHomeView] = useState<'beranda' | 'kegiatan-list' | 'kegiatan-detail'>('beranda');
  const [selectedKegiatan, setSelectedKegiatan] = useState<VillageActivity | null>(null);
  const [activeSubService, setActiveSubService] = useState<'menu' | 'surat' | 'pajak' | 'umkm'>('menu');
  const [authScreen, setAuthScreen] = useState<'none' | 'login' | 'register'>('none');

  // Device simulation frame
  const [viewportMode, setViewportMode] = useState<'phone' | 'phablet' | 'full'>('phone');
  const [outdoorHighContrast, setOutdoorHighContrast] = useState(false);

  // Modal code viewer
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  // Dynamic application state (starts as Guest / null)
  const [user, setUser] = useState<VillageUser | null>(null);
  const [registeredAccounts, setRegisteredAccounts] = useState<
    Array<{ username: string; password: string; user: VillageUser }>
  >([]);
  const [umkmList] = useState<UmkmProduct[]>(mockUmkmList);
  const [applications, setApplications] = useState<ServiceApplication[]>(mockApplications);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleNavigateTab = (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => {
    setActiveTab(tab);
    if (tab === 'beranda') {
      setActiveHomeView('beranda');
      setSelectedKegiatan(null);
    }
    if (tab === 'layanan') {
      setActiveSubService('menu');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSpecificService = (service: 'surat' | 'pajak' | 'umkm') => {
    setActiveTab('layanan');
    setActiveSubService(service);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSuratSuccess = (newSurat: any) => {
    const newEntry: ServiceApplication = {
      id: `APP-${Date.now().toString().slice(-4)}`,
      trackingNumber: newSurat.trackingNumber,
      type: newSurat.type,
      date: 'Hari ini, baru saja',
      status: 'diproses',
      statusLabel: 'Sedang Diproses',
      notes: 'Permohonan berhasil diterima sistem dan masuk antrean tanda tangan Kades.',
      applicantName: user?.name || 'Warga Balonggebang',
      estimatedCompletion: '1x24 Jam Kerja',
    };
    setApplications([newEntry, ...applications]);
    showToast(`Pengajuan ${newSurat.type} berhasil dikirim!`);
  };

  const handleUmkmSuccess = (newUmkmData: any) => {
    const newEntry: ServiceApplication = {
      id: `APP-${Date.now().toString().slice(-4)}`,
      trackingNumber: newUmkmData.trackingNumber,
      type: newUmkmData.type,
      date: 'Hari ini, baru saja',
      status: 'diproses',
      statusLabel: 'Sedang Diproses',
      notes: 'Foto produk dan nomor kontak usaha sedang diverifikasi admin desa.',
      applicantName: user?.name || 'Warga Balonggebang',
      estimatedCompletion: '1-2 Hari Kerja',
    };
    setApplications([newEntry, ...applications]);
    showToast(`Pendaftaran UMKM berhasil dikirim ke Admin Desa!`);
  };

  return (
    <div
      className={`min-h-screen bg-[#030712] text-white flex flex-col font-sans transition-colors ${
        outdoorHighContrast ? 'contrast-125 saturate-125' : ''
      }`}
    >
      {/* TOP SIMULATOR CONTROL BAR */}
      <header className="bg-[#0B152B] border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs z-50 sticky top-0 shadow-lg">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <div className="flex flex-col">
            <span className="font-bold text-white text-xs md:text-sm flex items-center gap-1.5">
              Portal Desa Balonggebang
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Inertia.js + Tailwind
              </span>
            </span>
            <span className="text-[10px] text-slate-400">
              Mobile-First Design (Kec. Gondang, Nganjuk)
            </span>
          </div>
        </div>

        {/* Viewport and Feature Toggles */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Outdoor Contrast Toggle */}
          <button
            type="button"
            onClick={() => setOutdoorHighContrast(!outdoorHighContrast)}
            title="Mode Kontras Tinggi Outdoor (Di bawah terik matahari)"
            className={`min-h-[38px] px-3 py-1.5 rounded-xl border flex items-center gap-1.5 font-semibold text-xs transition-all active:scale-95 ${
              outdoorHighContrast
                ? 'bg-amber-400 text-slate-950 border-amber-300 ring-2 ring-amber-400/50'
                : 'bg-slate-800/90 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">Kontras Outdoor</span>
          </button>

          {/* Viewport Mode Switcher */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5">
            <button
              type="button"
              onClick={() => setViewportMode('phone')}
              title="Layar HP Standar (390px)"
              className={`p-2 rounded-lg transition-all ${
                viewportMode === 'phone'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('phablet')}
              title="Layar HP Lebar (430px)"
              className={`p-2 rounded-lg transition-all ${
                viewportMode === 'phablet'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('full')}
              title="Responsif Layar Penuh"
              className={`p-2 rounded-lg transition-all ${
                viewportMode === 'full'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Code Viewer Button */}
          <button
            type="button"
            onClick={() => setIsCodeModalOpen(true)}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
          >
            <FileCode className="w-4 h-4 stroke-[2.5]" />
            <span>Lihat Kode Laravel Inertia</span>
          </button>
        </div>
      </header>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm bg-emerald-500 text-slate-950 font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-sm border border-emerald-200"
        >
          <CheckCircle2 className="w-5 h-5 stroke-[2.5] shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* VIEWPORT WRAPPER */}
      <div className="flex-1 flex justify-center items-start p-0 sm:py-6 sm:px-4 bg-[#02050E]">
        <div
          className={`w-full transition-all duration-300 shadow-2xl overflow-hidden ${
            viewportMode === 'phone'
              ? 'max-w-[400px] sm:rounded-[38px] sm:border-[8px] sm:border-slate-800 sm:ring-4 sm:ring-blue-500/20 sm:my-2'
              : viewportMode === 'phablet'
              ? 'max-w-[440px] sm:rounded-[38px] sm:border-[8px] sm:border-slate-800 sm:ring-4 sm:ring-blue-500/20 sm:my-2'
              : 'max-w-2xl sm:rounded-3xl sm:border sm:border-slate-800 sm:my-2'
          }`}
        >
          {/* RENDER AUTH SCREENS OR CURRENT ACTIVE TAB */}
          {authScreen === 'login' ? (
            <Login
              registeredAccounts={registeredAccounts}
              onLoginSuccess={(loggedInUser) => {
                setUser(loggedInUser);
                setAuthScreen('none');
                setActiveTab('akun');
                showToast(`Selamat datang kembali, ${loggedInUser.name}!`);
              }}
              onGoToRegister={() => setAuthScreen('register')}
              onContinueAsGuest={() => {
                setAuthScreen('none');
              }}
            />
          ) : authScreen === 'register' ? (
            <Register
              dusunList={mockDusunList.filter((d) => d !== 'Semua Dusun')}
              onBackToLogin={() => setAuthScreen('login')}
              onRegisterSuccess={(payload) => {
                setRegisteredAccounts((prev) => [...prev, payload]);
                showToast('Registrasi berhasil dikirim, menunggu verifikasi admin desa.');
              }}
            />
          ) : (
            <>
              {activeTab === 'beranda' && (
                <>
                  {activeHomeView === 'beranda' && (
                    <Beranda
                      auth={{ user }}
                      villageInfo={mockVillageInfo}
                      featuredUmkm={umkmList}
                      onNavigateTab={handleNavigateTab}
                      onOpenService={handleOpenSpecificService}
                      onSelectProduct={() => {
                        handleNavigateTab('umkm');
                      }}
                      onOpenLoginModal={() => setAuthScreen('login')}
                      onOpenKegiatan={() => {
                        setActiveHomeView('kegiatan-list');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  )}

                  {activeHomeView === 'kegiatan-list' && (
                    <KegiatanIndex
                      auth={{ user }}
                      villageInfo={mockVillageInfo}
                      kegiatanList={mockKegiatanList}
                      onBack={() => {
                        setActiveHomeView('beranda');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onSelectKegiatan={(kegiatan) => {
                        setSelectedKegiatan(kegiatan);
                        setActiveHomeView('kegiatan-detail');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onNavigateTab={handleNavigateTab}
                      onOpenLoginModal={() => setAuthScreen('login')}
                    />
                  )}

                  {activeHomeView === 'kegiatan-detail' && selectedKegiatan && (
                    <KegiatanDetail
                      auth={{ user }}
                      villageInfo={mockVillageInfo}
                      kegiatan={selectedKegiatan}
                      onBackToList={() => {
                        setActiveHomeView('kegiatan-list');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onNavigateTab={handleNavigateTab}
                      onOpenLoginModal={() => setAuthScreen('login')}
                    />
                  )}
                </>
              )}

              {activeTab === 'layanan' && (
                <>
                  {activeSubService === 'menu' && (
                    <LayananIndex
                      auth={{ user }}
                      villageInfo={mockVillageInfo}
                      initialService="menu"
                      onNavigateTab={handleNavigateTab}
                      onOpenLoginModal={() => setAuthScreen('login')}
                    />
                  )}
                  {activeSubService === 'surat' && (
                    <AjuanSurat
                      auth={{ user }}
                      villageInfo={mockVillageInfo}
                      onBack={() => setActiveSubService('menu')}
                      onNavigateTab={handleNavigateTab}
                      onSubmitSuccess={handleSuratSuccess}
                      onOpenLoginModal={() => setAuthScreen('login')}
                    />
                  )}
                  {activeSubService === 'pajak' && (
                    <BayarPajak
                      auth={{ user }}
                      villageInfo={mockVillageInfo}
                      onBack={() => setActiveSubService('menu')}
                      onNavigateTab={handleNavigateTab}
                      onOpenLoginModal={() => setAuthScreen('login')}
                    />
                  )}
                  {activeSubService === 'umkm' && (
                    <AjuanUmkm
                      auth={{ user }}
                      villageInfo={mockVillageInfo}
                      onBack={() => setActiveSubService('menu')}
                      onNavigateTab={handleNavigateTab}
                      onSubmitSuccess={handleUmkmSuccess}
                      onOpenLoginModal={() => setAuthScreen('login')}
                    />
                  )}
                </>
              )}

              {activeTab === 'umkm' && (
                <UmkmIndex
                  auth={{ user }}
                  villageInfo={mockVillageInfo}
                  umkmList={umkmList}
                  dusunList={mockDusunList}
                  onNavigateTab={handleNavigateTab}
                  onOpenAjuanUmkm={() => handleOpenSpecificService('umkm')}
                  onOpenLoginModal={() => setAuthScreen('login')}
                />
              )}

              {activeTab === 'akun' && (
                <Akun
                  auth={{ user }}
                  villageInfo={mockVillageInfo}
                  applications={applications}
                  onNavigateTab={handleNavigateTab}
                  onOpenService={handleOpenSpecificService}
                  onOpenLogin={() => setAuthScreen('login')}
                  onOpenRegister={() => setAuthScreen('register')}
                  onLogout={() => {
                    setUser(null);
                    showToast('Anda telah keluar. Saat ini dalam mode pengunjung.');
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
