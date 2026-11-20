import React, { useState } from 'react';
import {
  FileText,
  CreditCard,
  Store,
  Info,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Download,
  AlertCircle,
  PhoneCall,
  UserCheck,
  Shield,
  X,
  LogIn,
  UserPlus,
  LogOut,
  UserRound,
} from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo, ServiceApplication } from '@/src/types/village';
import { mockApplications } from '@/src/data/mockData';

export interface AkunProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  applications?: ServiceApplication[];
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenService?: (serviceType: 'surat' | 'umkm' | 'pajak') => void;
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
  onLogout?: () => void;
}

export const Akun: React.FC<AkunProps> = ({
  auth = { user: null },
  villageInfo,
  applications = mockApplications,
  onNavigateTab,
  onOpenService,
  onOpenLogin,
  onOpenRegister,
  onLogout,
}) => {
  const [selectedApp, setSelectedApp] = useState<ServiceApplication | null>(null);
  const [filterStatus, setFilterStatus] = useState<'semua' | 'diterima' | 'diproses' | 'ditolak'>('semua');
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const currentUser = auth?.user ?? null;

  const filteredApps = applications.filter((app) => {
    if (filterStatus === 'semua') return true;
    return app.status === filterStatus;
  });

  const getStatusBadge = (status: ServiceApplication['status']) => {
    switch (status) {
      case 'diterima':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold bg-emerald-600/90 text-white border border-emerald-400/40 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" /> Diterima
          </span>
        );
      case 'ditolak':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold bg-rose-700/90 text-white border border-rose-400/40 shadow-sm">
            <XCircle className="w-3.5 h-3.5" /> Ditolak
          </span>
        );
      case 'diproses':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold bg-amber-600/90 text-white border border-amber-400/40 shadow-sm">
            <Clock className="w-3.5 h-3.5" /> Sedang Diproses
          </span>
        );
    }
  };

  return (
    <VillageAppLayout
      activeTab="akun"
      title={currentUser ? 'Dashboard Warga' : 'Akun Pengunjung'}
      subtitle={currentUser ? 'Akun & Riwayat Layanan Desa' : 'Portal Desa Balonggebang'}
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLogin}
    >
      {!currentUser ? (
        <div className="space-y-5">
          {/* POLITE GUEST GREETING CARD */}
          <section className="bg-gradient-to-br from-[#122347] via-[#101F3E] to-[#0A162F] border border-blue-500/25 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-slate-800 border-2 border-amber-400/70 flex items-center justify-center text-amber-400 shrink-0 shadow-md">
                <UserRound className="w-7 h-7" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Mode Pengunjung
                </span>
                <h2 className="text-lg md:text-xl font-extrabold text-white leading-tight">
                  Selamat Datang, Bapak/Ibu
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Tamu Portal Resmi Desa Balonggebang
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base text-slate-200 leading-relaxed">
              Saat ini Bapak/Ibu mengakses portal sebagai pengunjung. Silakan masuk atau daftarkan akun warga agar dapat memantau status ajuan surat, pendaftaran UMKM, dan pembayaran pajak secara mandiri.
            </p>

            {/* THUMB-FRIENDLY LOGIN & REGISTER ACTIONS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenLogin}
                className="w-full min-h-[52px] px-5 rounded-2xl bg-gradient-to-b from-[#64748B] to-[#3B475C] hover:from-[#72839B] hover:to-[#475569] text-white font-bold text-base border border-slate-300/35 shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-amber-400/50"
              >
                <LogIn className="w-5 h-5" />
                <span>Masuk Akun</span>
              </button>

              <button
                type="button"
                onClick={onOpenRegister}
                className="w-full min-h-[52px] px-5 rounded-2xl bg-[#0A1328]/90 hover:bg-slate-800 border border-slate-400/70 text-white font-bold text-base active:scale-[0.98] transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-amber-400/40"
              >
                <UserPlus className="w-5 h-5" />
                <span>Registrasi Akun</span>
              </button>
            </div>
          </section>

          {/* KEUNTUNGAN MEMILIKI AKUN WARGA */}
          <section className="bg-[#0F1D3B]/90 border border-slate-800 rounded-2xl p-4 md:p-5 space-y-3">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wide">
              Manfaat Akun Warga Terverifikasi
            </h3>
            <div className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Pantau status permohonan surat dan unduh PDF resmi langsung dari HP.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Cek tagihan dan bukti lunas Pajak Bumi &amp; Bangunan (PBB-P2) via NIK.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Kelola promosi usaha UMKM warga di katalog resmi desa.</span>
              </div>
            </div>
          </section>

          {/* BANTUAN OPERATOR BALAI DESA */}
          <section className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-2">
            <p className="font-bold text-white text-sm">Butuh bantuan aktivasi akun warga?</p>
            <p className="text-slate-300 leading-relaxed">
              Apabila Bapak/Ibu mengalami kendala saat registrasi atau lupa kata sandi, silakan hubungi petugas Balai Desa Balonggebang.
            </p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold rounded-xl active:scale-95 transition-all text-xs"
            >
              <PhoneCall className="w-4 h-4" /> WhatsApp Call Center Desa
            </a>
          </section>
        </div>
      ) : (
      <div className="space-y-5">
        {/* PROFILE HEADER - Authenticated Resident */}
        <div className="bg-gradient-to-r from-[#112144] to-[#0A162F] p-4 rounded-2xl border border-blue-500/25 shadow-lg space-y-3">
          <div className="flex items-center gap-3.5">
            <div className="relative w-14 h-14 rounded-full overflow-hidden bg-slate-700 border-2 border-amber-400 shrink-0 shadow-md">
              {currentUser.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-bold text-amber-400 text-lg">
                  {currentUser.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg md:text-xl font-extrabold text-white truncate">
                  HALO, {currentUser.name}
                </h2>
                <span title="Warga Terverifikasi">
                  <Shield className="w-4 h-4 text-emerald-400 fill-emerald-500/30 shrink-0" />
                </span>
              </div>
              <p className="text-[11px] md:text-xs text-slate-300 font-semibold tracking-wide uppercase truncate mt-0.5">
                DASHBOARD WARGA · {currentUser.dusun}
              </p>
              <p className="text-[11px] font-mono text-amber-300/90 mt-0.5 whitespace-nowrap">
                NIK: {currentUser.nik.slice(0, 6)}******{currentUser.nik.slice(-4)} (RT {currentUser.rt}/RW {currentUser.rw})
              </p>
            </div>
          </div>

          {onLogout && (
            <div className="pt-2 border-t border-slate-700/60 flex justify-end">
              <button
                type="button"
                onClick={onLogout}
                aria-label="Keluar dari akun warga"
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-slate-800/90 hover:bg-rose-900/60 border border-slate-700 hover:border-rose-400/50 text-slate-200 hover:text-rose-200 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar Akun</span>
              </button>
            </div>
          )}
        </div>

        {/* INFO NOTICE BANNER - Cleaned from Design Mockup */}
        <section className="bg-[#122347] border border-blue-500/30 rounded-2xl p-4 md:p-5 shadow-md">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-400/40 mt-0.5">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-amber-400">
                Layanan Desa Balonggebang
              </h3>
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                Ajukan surat resmi, Daftarkan UMKM, dan Bayar pajak bumi bangunan langsung dari HP Anda tanpa perlu antre di balai desa.
              </p>
            </div>
          </div>
        </section>

        {/* 3 QUICK ACTION BUTTONS - Ajukan Surat, Daftarkan UMKM, Bayar Pajak */}
        <section
          aria-label="Aksi Cepat Warga"
          className="grid grid-cols-3 gap-2.5 bg-[#0D1A36] p-3 rounded-2xl border border-slate-800 shadow-md"
        >
          {/* Tile 1: Ajukan Surat */}
          <button
            type="button"
            onClick={() => onOpenService && onOpenService('surat')}
            className="flex flex-col items-center justify-center min-h-[96px] p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 active:scale-95 border border-slate-700 transition-all text-center group focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-300 group-hover:text-amber-400 flex items-center justify-center mb-1.5 border border-blue-400/30">
              <FileText className="w-6 h-6 stroke-[2.2]" />
            </div>
            <span className="text-xs font-bold text-slate-100 leading-tight">
              Ajukan Surat
            </span>
          </button>

          {/* Tile 2: Daftarkan UMKM */}
          <button
            type="button"
            onClick={() => onOpenService && onOpenService('umkm')}
            className="flex flex-col items-center justify-center min-h-[96px] p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 active:scale-95 border border-slate-700 transition-all text-center group focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-600/20 text-amber-300 group-hover:text-amber-300 flex items-center justify-center mb-1.5 border border-amber-400/30">
              <Store className="w-6 h-6 stroke-[2.2]" />
            </div>
            <span className="text-xs font-bold text-slate-100 leading-tight">
              Daftarkan UMKM
            </span>
          </button>

          {/* Tile 3: Bayar Pajak */}
          <button
            type="button"
            onClick={() => onOpenService && onOpenService('pajak')}
            className="flex flex-col items-center justify-center min-h-[96px] p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 active:scale-95 border border-slate-700 transition-all text-center group focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-600/20 text-emerald-300 group-hover:text-emerald-300 flex items-center justify-center mb-1.5 border border-emerald-400/30">
              <CreditCard className="w-6 h-6 stroke-[2.2]" />
            </div>
            <span className="text-xs font-bold text-slate-100 leading-tight">
              Bayar Pajak
            </span>
          </button>
        </section>

        {/* STATUS TERBARU SECTION */}
        <section aria-labelledby="status-terbaru-heading" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3
              id="status-terbaru-heading"
              className="text-lg md:text-xl font-extrabold text-amber-400 tracking-tight"
            >
              Status Terbaru
            </h3>
            <button
              type="button"
              onClick={() => setShowHistoryModal(true)}
              className="text-xs md:text-sm font-semibold text-amber-400 hover:text-amber-300 min-h-[40px] px-2 flex items-center transition-colors"
            >
              Lihat Riwayat
            </button>
          </div>

          {/* APPLICATION STATUS CARDS */}
          <div className="space-y-2.5">
            {filteredApps.slice(0, 4).map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => setSelectedApp(app)}
                className="w-full text-left p-4 rounded-2xl bg-[#112140] hover:bg-[#162a52] border border-slate-700/80 shadow-md flex items-center justify-between gap-3 cursor-pointer active:scale-98 transition-all group"
              >
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm md:text-base font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                    {app.type}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-1 font-mono whitespace-nowrap overflow-hidden">
                    <span className="truncate">{app.trackingNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="shrink-0">{app.date.split(',')[0]}</span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  {getStatusBadge(app.status)}
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-400" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* BANTUAN OPERATOR BALAI DESA */}
        <section className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-2">
          <p className="font-bold text-white">Butuh bantuan pengurusan dokumen?</p>
          <p className="text-slate-400">
            Hubungi Petugas Pelayanan Desa Balonggebang melalui kontak resmi kami di jam kerja.
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-700/80 hover:bg-emerald-600 text-white font-semibold rounded-xl active:scale-95 transition-all text-xs"
          >
            <PhoneCall className="w-3.5 h-3.5" /> WhatsApp Call Center Desa
          </a>
        </section>
      </div>
      )}

      {/* DETAIL MODAL FOR APPLICATION STATUS */}
      {selectedApp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm bg-[#0C1733] border border-blue-500/40 rounded-2xl p-5 text-white space-y-4 shadow-2xl">
            {/* Modal header */}
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">
                  {selectedApp.trackingNumber}
                </span>
                <h3 className="text-base font-bold text-white leading-tight">
                  {selectedApp.type}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Status indicator */}
            <div className="p-3 bg-slate-900 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Status Saat Ini:</span>
              {getStatusBadge(selectedApp.status)}
            </div>

            {/* Timeline progression */}
            <div className="space-y-2 text-xs">
              <p className="font-bold text-amber-400 uppercase tracking-wider text-[11px]">
                Riwayat Proses Dokumen:
              </p>
              <div className="space-y-2 border-l-2 border-slate-700 ml-2 pl-3 py-1">
                <div className="relative">
                  <span className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-[#0C1733]" />
                  <p className="font-semibold text-white">Permohonan Dikirim Warga</p>
                  <p className="text-[10px] text-slate-400">{selectedApp.date}</p>
                </div>
                <div className="relative">
                  <span
                    className={`absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-[#0C1733] ${
                      selectedApp.status === 'ditolak'
                        ? 'bg-rose-500'
                        : selectedApp.status === 'diterima'
                        ? 'bg-emerald-500'
                        : 'bg-amber-400 animate-pulse'
                    }`}
                  />
                  <p className="font-semibold text-white">Verifikasi Admin Desa</p>
                  <p className="text-[10px] text-slate-400">
                    {selectedApp.status === 'diterima'
                      ? 'Lolos Verifikasi'
                      : selectedApp.status === 'ditolak'
                      ? 'Ditolak - Data Tidak Lengkap'
                      : 'Sedang Diperiksa Petugas'}
                  </p>
                </div>
                {selectedApp.status === 'diterima' && (
                  <div className="relative">
                    <span className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-[#0C1733]" />
                    <p className="font-semibold text-white">Tanda Tangan Digital Kades Selesai</p>
                    <p className="text-[10px] text-emerald-400">Dokumen Siap Digunakan</p>
                  </div>
                )}
              </div>
            </div>

            {/* Notes / Reject Reason */}
            {selectedApp.notes && (
              <div className="p-3 bg-slate-900/80 rounded-xl text-xs text-slate-300">
                <p className="font-bold text-amber-300 mb-0.5">Catatan Petugas:</p>
                <p>{selectedApp.notes}</p>
              </div>
            )}

            {selectedApp.rejectReason && (
              <div className="p-3 bg-rose-950/60 border border-rose-500/50 rounded-xl text-xs text-rose-200">
                <p className="font-bold text-rose-300 mb-0.5">Alasan Penolakan:</p>
                <p>{selectedApp.rejectReason}</p>
              </div>
            )}

            {/* Modal actions */}
            <div className="pt-2 flex flex-col gap-2">
              {selectedApp.status === 'diterima' && (
                <button
                  type="button"
                  onClick={() =>
                    alert(`Mengunduh dokumen resmi digital ${selectedApp.trackingNumber} (PDF format ber-barcode).`)
                  }
                  className="w-full min-h-[48px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md"
                >
                  <Download className="w-4 h-4" /> Unduh Dokumen Resmi (PDF)
                </button>
              )}

              {selectedApp.status === 'ditolak' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedApp(null);
                    if (onOpenService) onOpenService('surat');
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md"
                >
                  Ajukan Ulang dengan Data Baru
                </button>
              )}

              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="w-full min-h-[44px] rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-all"
              >
                Tutup Rincian
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FILTER RIWAYAT LENGKAP */}
      {showHistoryModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm bg-[#0C1733] border border-blue-500/40 rounded-2xl p-5 text-white space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h3 className="text-base font-bold text-amber-400">Riwayat Pengajuan Lengkap</h3>
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Filter tags */}
            <div className="grid grid-cols-4 gap-1.5 text-xs font-semibold">
              {(['semua', 'diterima', 'diproses', 'ditolak'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`py-1.5 px-2 rounded-lg text-center capitalize transition-all ${
                    filterStatus === status
                      ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Application list */}
            <div className="space-y-2 overflow-y-auto flex-1 pr-1">
              {filteredApps.length > 0 ? (
                filteredApps.map((app) => (
                  <div
                    key={app.id}
                    onClick={() => {
                      setShowHistoryModal(false);
                      setSelectedApp(app);
                    }}
                    className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 hover:border-amber-400/50 cursor-pointer space-y-1.5 transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-sm text-white">{app.type}</p>
                      {getStatusBadge(app.status)}
                    </div>
                    <p className="text-[11px] font-mono text-slate-400">{app.trackingNumber}</p>
                    <p className="text-[10px] text-slate-400">{app.date}</p>
                  </div>
                ))
              ) : (
                <p className="text-center text-xs text-slate-400 py-6">
                  Tidak ada riwayat permohonan dengan status "{filterStatus}".
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowHistoryModal(false)}
              className="w-full min-h-[44px] rounded-xl bg-slate-800 text-white font-medium text-xs"
            >
              Tutup Riwayat
            </button>
          </div>
        </div>
      )}
    </VillageAppLayout>
  );
};
export default Akun;
