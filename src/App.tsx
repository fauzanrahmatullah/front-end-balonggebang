import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import {
  CheckCircle2,
  Home,
  FileText,
  Store,
  UserCircle,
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

export default function App() {
  // Logo splash screen state
  const [showSplash, setShowSplash] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Navigation state
  const [activeTab, setActiveTab] = useState<'beranda' | 'layanan' | 'umkm' | 'akun'>('beranda');
  const [activeHomeView, setActiveHomeView] = useState<'beranda' | 'kegiatan-list' | 'kegiatan-detail'>('beranda');
  const [selectedKegiatan, setSelectedKegiatan] = useState<VillageActivity | null>(null);
  const [activeSubService, setActiveSubService] = useState<'menu' | 'surat' | 'pajak' | 'umkm'>('menu');
  const [authScreen, setAuthScreen] = useState<'none' | 'login' | 'register'>('none');

  //start user as Guest / null
  const [user, setUser] = useState<VillageUser | null>(null);
  const [registeredAccounts, setRegisteredAccounts] = useState<
    Array<{ username: string; password: string; user: VillageUser }>
  >([]);
  const [umkmList, setUmkmList] = useState<UmkmProduct[]>(mockUmkmList);
  const [applications, setApplications] = useState<ServiceApplication[]>(mockApplications);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    api.get('/umkm') //nyoba backend Laravel, kalo backend mati pake mock data lokal (src/data/mockData.ts)
      .then((response) => {
        if (response.data && response.data.length > 0) {
          setUmkmList(response.data);
        }
      })
      .catch((error) => {
        console.log('Server Laravel belum aktif, memakai mock data lokal:', error);
      });
  }, []);

  // Timer Logo Splash Screen
  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1500); //1,5 detik statis

    const removeTimer = setTimeout(() => {
      setShowSplash(false);
    }, 2000); //.5 detik fade out

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  //notifikasi singkat untuk pesan perintah/sukses/eror
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleNavigateTab = (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => {
    setAuthScreen('none');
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
    // Kunci semua layanan (surat, pajak, umkm) jika belum login
    if (!user) {
      showToast('Silakan masuk akun warga terlebih dahulu untuk mengakses layanan ini.');
      setAuthScreen('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setAuthScreen('none');
    setActiveTab('layanan');
    setActiveSubService(service);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSuratSuccess = async (newSurat: any) => {
    try {
      // Kirim data form ke Laravel (ini kemarin cuma coba bagian ajuan surat aja)
      const response = await api.post('/surat', newSurat);

      const newEntry: ServiceApplication = {
        id: `APP-${Date.now().toString().slice(-4)}`,
        trackingNumber: response.data.trackingNumber || newSurat.trackingNumber,
        type: newSurat.type,
        date: 'Hari ini, baru saja',
        status: 'diproses',
        statusLabel: 'Sedang Diproses (Terkirim ke Server)',
        notes: response.data.message || 'Permohonan berhasil diterima server Laravel.',
        applicantName: user?.name || 'Warga Balonggebang',
        estimatedCompletion: '1x24 Jam Kerja',
      };
      setApplications([newEntry, ...applications]);
      showToast(`Sukses! ${response.data.message || 'Surat terkirim ke Laravel'}`);
    } catch (error) {
      // otomatis backup kalau laravel mati
      const newEntry: ServiceApplication = {
        id: `APP-${Date.now().toString().slice(-4)}`,
        trackingNumber: newSurat.trackingNumber,
        type: newSurat.type,
        date: 'Hari ini, baru saja',
        status: 'diproses',
        statusLabel: 'Sedang Diproses (Mode Lokal)',
        notes: 'Server Laravel belum aktif, data disimpan sementara di browser.',
        applicantName: user?.name || 'Warga Balonggebang',
        estimatedCompletion: '1x24 Jam Kerja',
      };
      setApplications([newEntry, ...applications]);
      showToast(`Pengajuan ${newSurat.type} tersimpan (Mode Lokal)!`);
    }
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
    <div className="min-h-screen bg-[#02050E] text-white flex flex-col font-sans w-full relative">
      {/* SPLASH SCREEN logo awal */}
      {showSplash && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02050E] transition-opacity duration-500 ease-in-out ${
            isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        > 
          {/* header */}
          <div className="flex flex-col items-center gap-4">
            <img
              src="/logo-desa.png"
              alt="Logo Desa Balonggebang"
              className="w-24 h-24 rounded-full object-cover shadow-2xl border-2 border-amber-400/40"
            />
            <div className="text-center">
              <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-wide">
                Portal Desa Balonggebang
              </h1>
              <p className="text-xs md:text-sm text-slate-400 mt-1">
                Kec. Gondang, Kab. Nganjuk
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-6 md:top-24 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-sm bg-emerald-500 text-slate-950 font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-sm border border-emerald-200"
        >
          <CheckCircle2 className="w-5 h-5 stroke-[2.5] shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* 1. NAVBAR DESKTOP */}
      <nav className="hidden md:flex sticky top-0 z-50 bg-[#0B152B]/95 backdrop-blur-md border-b border-slate-800 px-8 py-4 items-center justify-between shadow-lg">
        <div
          onClick={() => handleNavigateTab('beranda')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src="/logo-desa.png"
            alt="Logo Desa Balonggebang"
            className="w-9 h-9 rounded-full object-cover border border-slate-700/60 shadow-sm"
          />
          <div className="flex flex-col">
            <span className="font-bold text-white text-lg tracking-wide">Portal Balonggebang</span>
            <span className="text-xs text-slate-400">Kec. Gondang, Nganjuk</span>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-6 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => handleNavigateTab('beranda')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'beranda' && authScreen === 'none'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => handleNavigateTab('layanan')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'layanan' && authScreen === 'none'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Layanan
          </button>
          <button
            type="button"
            onClick={() => handleNavigateTab('umkm')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'umkm' && authScreen === 'none'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            UMKM
          </button>
          <button
            type="button"
            onClick={() => handleNavigateTab('akun')}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'akun' || authScreen !== 'none'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Akun Saya
          </button>
        </div>
      </nav>

      {/* KONTEN UTAMA */}
      <main className="flex-1 w-full max-w-7xl mx-auto md:px-6 md:py-6 pb-24 md:pb-8">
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
      </main>

      {/* 2. NAVIGASI BAWAH MOBILE */}
      <div className="block md:hidden">
        <nav className="fixed bottom-0 w-full z-50 bg-[#0B152B]/95 backdrop-blur-lg border-t border-slate-800 flex justify-around items-center pb-safe pt-1 px-1 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <button
            type="button"
            onClick={() => handleNavigateTab('beranda')}
            className="flex flex-col items-center justify-center p-2.5 w-full relative"
          >
            {activeTab === 'beranda' && authScreen === 'none' && (
              <span className="absolute top-0 w-8 h-1 bg-blue-500 rounded-b-full" />
            )}
            <Home
              className={`w-5 h-5 mb-1.5 transition-colors ${
                activeTab === 'beranda' && authScreen === 'none'
                  ? 'text-blue-400 fill-blue-400/20'
                  : 'text-slate-400'
              }`}
            />
            <span
              className={`text-[10px] font-medium ${
                activeTab === 'beranda' && authScreen === 'none'
                  ? 'text-blue-400'
                  : 'text-slate-400'
              }`}
            >
              Beranda
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateTab('layanan')}
            className="flex flex-col items-center justify-center p-2.5 w-full relative"
          >
            {activeTab === 'layanan' && authScreen === 'none' && (
              <span className="absolute top-0 w-8 h-1 bg-blue-500 rounded-b-full" />
            )}
            <FileText
              className={`w-5 h-5 mb-1.5 transition-colors ${
                activeTab === 'layanan' && authScreen === 'none'
                  ? 'text-blue-400 fill-blue-400/20'
                  : 'text-slate-400'
              }`}
            />
            <span
              className={`text-[10px] font-medium ${
                activeTab === 'layanan' && authScreen === 'none'
                  ? 'text-blue-400'
                  : 'text-slate-400'
              }`}
            >
              Layanan
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateTab('umkm')}
            className="flex flex-col items-center justify-center p-2.5 w-full relative"
          >
            {activeTab === 'umkm' && authScreen === 'none' && (
              <span className="absolute top-0 w-8 h-1 bg-blue-500 rounded-b-full" />
            )}
            <Store
              className={`w-5 h-5 mb-1.5 transition-colors ${
                activeTab === 'umkm' && authScreen === 'none'
                  ? 'text-blue-400 fill-blue-400/20'
                  : 'text-slate-400'
              }`}
            />
            <span
              className={`text-[10px] font-medium ${
                activeTab === 'umkm' && authScreen === 'none'
                  ? 'text-blue-400'
                  : 'text-slate-400'
              }`}
            >
              UMKM
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateTab('akun')}
            className="flex flex-col items-center justify-center p-2.5 w-full relative"
          >
            {(activeTab === 'akun' || authScreen !== 'none') && (
              <span className="absolute top-0 w-8 h-1 bg-blue-500 rounded-b-full" />
            )}
            <UserCircle
              className={`w-5 h-5 mb-1.5 transition-colors ${
                activeTab === 'akun' || authScreen !== 'none'
                  ? 'text-blue-400 fill-blue-400/20'
                  : 'text-slate-400'
              }`}
            />
            <span
              className={`text-[10px] font-medium ${
                activeTab === 'akun' || authScreen !== 'none'
                  ? 'text-blue-400'
                  : 'text-slate-400'
              }`}
            >
              Akun
            </span>
          </button>
        </nav>
      </div>
    </div>
  );
}