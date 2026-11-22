import React, { useState } from 'react';
import { Search, CreditCard, QrCode, CheckCircle2, AlertTriangle, Download, ArrowLeft, Building2, User } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo, TaxBill } from '@/src/types/village';
import { mockTaxBills } from '@/src/data/mockData';

export interface BayarPajakProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  onBack?: () => void;
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenLoginModal?: () => void;
}

export const BayarPajak: React.FC<BayarPajakProps> = ({
  auth,
  villageInfo,
  onBack,
  onNavigateTab,
  onOpenLoginModal,
}) => {
  const [nikInput, setNikInput] = useState(auth?.user?.nik || '3518042508930002');
  const [taxData, setTaxData] = useState<TaxBill | null>(
    mockTaxBills[auth?.user?.nik || '3518042508930002'] || null
  );
  const [searched, setSearched] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<'qris' | 'va' | 'loket'>('qris');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isPaidSuccess, setIsPaidSuccess] = useState(false);

  const handleSearchNik = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    setIsSearching(true);
    setSearched(false);

    setTimeout(() => {
      setIsSearching(false);
      setSearched(true);
      const cleanNik = nikInput.trim();
      if (mockTaxBills[cleanNik]) {
        setTaxData(mockTaxBills[cleanNik]);
      } else {
        // Fallback realistic bill for user input
        if (cleanNik.length === 16) {
          setTaxData({
            nik: cleanNik,
            nop: `35.18.040.005.011-${Math.floor(1000 + Math.random() * 9000)}.0`,
            taxpayerName: auth?.user?.name || 'WAJIB PAJAK DESA',
            address: 'Dusun Balonggebang Krajan RT 02 / RW 01',
            landArea: 185,
            buildingArea: 64,
            year: 2026,
            taxAmount: 65000,
            penaltyAmount: 0,
            totalAmount: 65000,
            isPaid: false,
          });
        } else {
          setTaxData(null);
          setSearchError('NIK tidak ditemukan atau digit belum genap 16 angka.');
        }
      }
    }, 600);
  };

  const handleConfirmPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setShowPaymentModal(false);
      setIsPaidSuccess(true);
      if (taxData) {
        setTaxData({
          ...taxData,
          isPaid: true,
          paymentDate: new Date().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
          receiptNumber: `BPD-PBB-${Date.now().toString().slice(-8)}`,
        });
      }
    }, 1500);
  };

  //blokir akses kalau belum login
  if (!auth?.user) {
    return (
      <div className="w-full px-4 pt-6 md:px-0">
        <div className="max-w-md mx-auto bg-[#0D1B36] border border-amber-500/30 rounded-2xl p-6 text-center space-y-4 shadow-xl">
          <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 text-2xl">
            🔒
          </div>
          <h3 className="text-lg font-extrabold text-white">
            Login Diperlukan
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Untuk menjaga privasi data NIK dan tagihan PBB Anda, silakan masuk menggunakan akun warga terlebih dahulu.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="flex-1 min-h-[46px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all"
              >
                Kembali
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (onOpenLoginModal) {
                  onOpenLoginModal();
                } else if (onNavigateTab) {
                  onNavigateTab('akun');
                }
              }}
              className="flex-1 min-h-[46px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition-all"
            >
              Masuk Sekarang
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <VillageAppLayout
      activeTab="layanan"
      title="Bayar Pajak via NIK"
      subtitle="Cek & bayar PBB-P2 warga Desa Balonggebang"
      showBack={true}
      onBack={onBack}
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLoginModal}
    >
      <div className="space-y-5">
        {/* NIK SEARCH FORM - Mobile optimized with large numbers */}
        <div className="bg-[#101E3D] border border-blue-500/25 rounded-2xl p-5 shadow-lg">
          <form onSubmit={handleSearchNik} className="space-y-3">
            <label htmlFor="nik-input-field" className="block text-xs font-bold uppercase tracking-wider text-amber-400">
              Masukkan Nomor Induk Kependudukan (NIK)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <input
                  id="nik-input-field"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={16}
                  value={nikInput}
                  onChange={(e) => setNikInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="Contoh: 351804xxxxxxxxxx"
                  className="w-full min-h-[50px] px-4 rounded-xl bg-[#091326] border border-slate-700 text-white font-mono text-base md:text-lg tracking-wider focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400">
                  {nikInput.length}/16
                </span>
              </div>
              <button
                type="submit"
                disabled={isSearching || nikInput.length < 16}
                className="min-h-[50px] px-6 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
              >
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-5 h-5 stroke-[2.5]" />
                    <span>Cek Tagihan</span>
                  </>
                )}
              </button>
            </div>
            {searchError && (
              <p className="text-xs text-rose-400 flex items-center gap-1 font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" /> {searchError}
              </p>
            )}
          </form>
        </div>

        {/* TAX BILL DETAILS CARD */}
        {searched && taxData && (
          <div className="bg-[#122347] border border-blue-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  SPPT PBB-P2 Tahun {taxData.year}
                </span>
                <h3 className="text-lg font-bold text-white leading-tight">
                  {taxData.taxpayerName}
                </h3>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase border ${
                  taxData.isPaid
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-400/50'
                    : 'bg-amber-500/20 text-amber-400 border-amber-400/50'
                }`}
              >
                {taxData.isPaid ? 'LUNAS' : 'BELUM LUNAS'}
              </div>
            </div>

            {/* Spec details grid */}
            <div className="grid grid-cols-2 gap-3 text-xs md:text-sm">
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <p className="text-slate-400">Nomor Objek Pajak (NOP)</p>
                <p className="font-mono font-bold text-white mt-0.5">{taxData.nop}</p>
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <p className="text-slate-400">Luas Tanah & Bangunan</p>
                <p className="font-bold text-white mt-0.5">
                  Bumi: {taxData.landArea}m² / Bng: {taxData.buildingArea}m²
                </p>
              </div>
              <div className="col-span-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <p className="text-slate-400">Letak Objek Pajak</p>
                <p className="font-bold text-white mt-0.5">{taxData.address}</p>
              </div>
            </div>

            {/* Calculation summary */}
            <div className="bg-slate-950/80 rounded-xl p-3.5 space-y-2 border border-slate-800">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Pokok Ketetapan Pajak</span>
                <span className="font-mono font-semibold">
                  Rp {taxData.taxAmount.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-300">
                <span>Denda Administrasi</span>
                <span className="font-mono font-semibold">
                  Rp {taxData.penaltyAmount.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="border-t border-slate-800 pt-2 flex justify-between items-center text-sm md:text-base font-extrabold text-amber-400">
                <span>Total Tagihan Pajak</span>
                <span className="font-mono text-lg md:text-xl">
                  Rp {taxData.totalAmount.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* ACTION SECTION */}
            {taxData.isPaid ? (
              <div className="space-y-3 pt-2">
                <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold">PBB Anda Sudah Lunas!</p>
                    <p className="text-[11px] text-emerald-300">
                      Tgl Bayar: {taxData.paymentDate || '2026'} | No. Bukti: {taxData.receiptNumber || 'BPD-PBB-88371'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => alert(`Mengunduh Tanda Terima PBB ${taxData.nop} (Format PDF Resmi Pemerintah Desa Balonggebang)`)}
                  className="w-full min-h-[50px] rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md"
                >
                  <Download className="w-4 h-4" /> Unduh Tanda Terima Lunas (PDF)
                </button>
              </div>
            ) : (
              <div className="space-y-4 pt-1">
                {/* Method selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-2">
                    Pilih Metode Pembayaran
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedMethod('qris')}
                      className={`min-h-[48px] p-2 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                        selectedMethod === 'qris'
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400/40'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <QrCode className="w-5 h-5" />
                      <span>QRIS Instan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMethod('va')}
                      className={`min-h-[48px] p-2 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                        selectedMethod === 'va'
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400/40'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <CreditCard className="w-5 h-5" />
                      <span>Virtual Account</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMethod('loket')}
                      className={`min-h-[48px] p-2 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                        selectedMethod === 'loket'
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400/40'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <Building2 className="w-5 h-5" />
                      <span>Loket Balai Desa</span>
                    </button>
                  </div>
                </div>

                {/* Pay CTA */}
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full min-h-[52px] rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-extrabold text-base transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Bayar Sekarang (Rp {taxData.totalAmount.toLocaleString('id-ID')})</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* PAYMENT MODAL (QRIS / VA) */}
        {showPaymentModal && taxData && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          >
            <div className="w-full max-w-sm bg-[#0B152B] border border-blue-500/40 rounded-2xl p-5 text-white space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <h3 className="text-base font-bold text-amber-400">
                  {selectedMethod === 'qris'
                    ? 'Scan QRIS Pajak PBB Desa'
                    : selectedMethod === 'va'
                    ? 'Virtual Account Bank Jatim'
                    : 'Petunjuk Bayar di Balai Desa'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300"
                >
                  ✕
                </button>
              </div>

              {selectedMethod === 'qris' && (
                <div className="text-center space-y-3">
                  <div className="p-3 bg-white rounded-xl inline-block shadow-md">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=00020101021126580014ID.GO.BALONGGEBANG5204${taxData.totalAmount}`}
                      alt="QRIS Pajak Desa"
                      className="w-44 h-44 object-contain mx-auto"
                    />
                  </div>
                  <p className="text-xs text-slate-300">
                    Bisa di-scan menggunakan <strong>BCA Mobile, Livin Mandiri, BRImo, Dana, GoPay, OVO, ShopeePay</strong>.
                  </p>
                  <p className="font-mono text-amber-400 text-base font-bold">
                    Total: Rp {taxData.totalAmount.toLocaleString('id-ID')}
                  </p>
                </div>
              )}

              {selectedMethod === 'va' && (
                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-900 rounded-xl space-y-1">
                    <p className="text-slate-400">Nomor Virtual Account Bank Jatim:</p>
                    <p className="font-mono text-lg font-bold text-amber-400 select-all">
                      1180 3518 0425 0893
                    </p>
                  </div>
                  <p className="text-slate-300">
                    Masukkan nomor VA di menu Bayar PBB pada ATM atau Mobile Banking Bank Jatim / Bank lain.
                  </p>
                </div>
              )}

              {selectedMethod === 'loket' && (
                <div className="space-y-2 text-xs text-slate-300">
                  <p>
                    Kunjungi loket kasir di <strong>Kantor Desa Balonggebang</strong> pada jam kerja dengan menyebutkan NIK Anda.
                  </p>
                  <p className="p-2.5 bg-slate-900 rounded-lg text-amber-300">
                    Bawa uang pas Rp {taxData.totalAmount.toLocaleString('id-ID')} untuk mempercepat pelayanan.
                  </p>
                </div>
              )}

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={handleConfirmPayment}
                  className="w-full min-h-[50px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  {isProcessingPayment ? (
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Konfirmasi Sudah Bayar</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="w-full min-h-[44px] rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs"
                >
                  Tutup / Kembali
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </VillageAppLayout>
  );
};
export default BayarPajak;
