import React, { useState } from 'react';
import { Upload, CheckCircle2, AlertCircle, FileText, X } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo } from '@/src/types/village';

export interface AjuanSuratProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  onBack?: () => void;
  onSubmitSuccess?: (data: any) => void;
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenLoginModal?: () => void;
}

export const AjuanSurat: React.FC<AjuanSuratProps> = ({
  auth,
  villageInfo,
  onBack,
  onSubmitSuccess,
  onNavigateTab,
  onOpenLoginModal,
}) => {
  const [jenisSurat, setJenisSurat] = useState('');
  const [keperluan, setKeperluan] = useState('');
  const [files, setFiles] = useState<{
    ktp: File | null;
    kk: File | null;
    rtRw: File | null;
  }>({
    ktp: null,
    kk: null,
    rtRw: null,
  });

  const [previews, setPreviews] = useState<{
    ktp?: string;
    kk?: string;
    rtRw?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const suratOptions = [
    'Surat Keterangan Usaha (SKU)',
    'Surat Keterangan Tidak Mampu (SKTM)',
    'Surat Keterangan Domisili',
    'Surat Pengantar SKCK Polsek',
    'Surat Keterangan Kelahiran',
    'Surat Keterangan Kematian',
    'Surat Keterangan Belum Menikah',
    'Surat Keterangan Pindah Domisili',
  ];

  const handleFileChange = (field: 'ktp' | 'kk' | 'rtRw', e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    // 1. Validasi MIME Type & Ekstensi (Hanya JPG, JPEG, PNG, dan PDF)
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    const isValidExtension = /\.(jpe?g|png|pdf)$/i.test(selected.name);

    if (!allowedMimeTypes.includes(selected.type) || !isValidExtension) {
      setErrorMsg('Format berkas tidak valid! Hanya diperbolehkan foto JPG, JPEG, PNG, atau dokumen PDF.');
      e.target.value = '';
      return;
    }

    // 2. Validasi ukuran maksimal (5 MB)
    const maxSize = 5 * 1024 * 1024;
    if (selected.size > maxSize) {
      setErrorMsg('Ukuran berkas terlalu besar. Maksimal 5 MB per file.');
      e.target.value = '';
      return;
    }

    setErrorMsg('');
    setFiles((prev) => ({ ...prev, [field]: selected }));
    setPreviews((prev) => ({ ...prev, [field]: URL.createObjectURL(selected) }));
  };

  const removeFile = (field: 'ktp' | 'kk' | 'rtRw') => {
    setFiles((prev) => ({ ...prev, [field]: null }));
    setPreviews((prev) => ({ ...prev, [field]: undefined }));

    const inputIds: Record<'ktp' | 'kk' | 'rtRw', string> = {
      ktp: 'upload-ktp',
      kk: 'upload-kk',
      rtRw: 'upload-rtrw',
    };
    const inputEl = document.getElementById(inputIds[field]) as HTMLInputElement | null;
    if (inputEl) inputEl.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!jenisSurat) {
      setErrorMsg('Silakan pilih Jenis Surat terlebih dahulu.');
      return;
    }
    if (!keperluan.trim()) {
      setErrorMsg('Silakan tuliskan Keperluan Mengajukan surat.');
      return;
    }
    if (!files.ktp || !files.kk) {
      setErrorMsg('Wajib mengunggah minimal Scan/Foto KTP dan KK asli yang masih berlaku.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedCode = `BLG/SRT/${new Date().getFullYear()}/${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedCode(generatedCode);
      if (onSubmitSuccess) {
        onSubmitSuccess({
          trackingNumber: generatedCode,
          type: jenisSurat,
          keperluan,
          date: 'Baru saja',
          status: 'diproses',
          statusLabel: 'Sedang Diproses',
        });
      }
    }, 1200);
  };

  //ga bisa kirim ajuan surat kalau belum login, jadi tampilkan pesan login dulu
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
            Untuk menjaga keamanan data dan arsip desa, Anda wajib masuk menggunakan akun warga sebelum membuat pengajuan.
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
      title="Pengajuan Surat"
      subtitle="Isi data dengan benar untuk diproses Admin Desa"
      showBack={true}
      onBack={onBack}
      auth={auth}
      villageInfo={villageInfo}
      onNavigate={onNavigateTab}
      onOpenLoginModal={onOpenLoginModal}
    >
      <div className="space-y-6">
        {submittedCode ? (
          <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-6 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-400/40">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>
            <h3 className="text-xl font-extrabold text-white">Pengajuan Surat Berhasil Terkirim!</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Nomor Registrasi Surat Anda:
            </p>
            <div className="p-3 bg-slate-950 rounded-xl border border-amber-400/50 text-amber-400 font-mono font-bold text-lg tracking-wider">
              {submittedCode}
            </div>
            <p className="text-xs text-slate-400">
              Admin dan Kepala Desa Balonggebang akan memverifikasi berkas Anda dalam 1x24 jam kerja. Anda dapat memantau statusnya di menu <strong>Akun</strong>.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab && onNavigateTab('akun')}
                className="w-full min-h-[50px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base transition-all shadow-md active:scale-95"
              >
                Lihat Status di Akun Saya
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmittedCode(null);
                  setJenisSurat('');
                  setKeperluan('');
                  setFiles({ ktp: null, kk: null, rtRw: null });
                  setPreviews({});
                }}
                className="w-full min-h-[48px] rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm transition-all"
              >
                Buat Pengajuan Baru
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {errorMsg && (
              <div className="p-3.5 bg-rose-950/80 border border-rose-500/80 text-rose-200 rounded-xl text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* FIELD 1: JENIS SURAT */}
            <div className="space-y-2">
              <label htmlFor="jenis-surat-select" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                Jenis Surat <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <select
                  id="jenis-surat-select"
                  value={jenisSurat}
                  onChange={(e) => setJenisSurat(e.target.value)}
                  className="w-full min-h-[50px] px-4 py-3 rounded-xl bg-[#132247] border border-slate-700 text-white text-base font-medium appearance-none focus:outline-none focus:ring-4 focus:ring-amber-400/50 transition-all shadow-sm"
                >
                  <option value="" disabled className="text-slate-400 bg-slate-900">
                    -- Pilih Jenis Surat yang Dibutuhkan --
                  </option>
                  {suratOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-slate-900 text-white">
                      {opt}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* FIELD 2: KEPERLUAN MENGAJUKAN */}
            <div className="space-y-2">
              <label htmlFor="keperluan-textarea" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                Keperluan Mengajukan <span className="text-rose-400">*</span>
              </label>
              <textarea
                id="keperluan-textarea"
                rows={3}
                value={keperluan}
                onChange={(e) => setKeperluan(e.target.value)}
                placeholder="Contoh: Untuk persyaratan pendaftaran beasiswa anak di SMAN 1 Gondang / Pengajuan KUR BRI..."
                className="w-full min-h-[100px] p-4 rounded-xl bg-[#132247] border border-slate-700 text-white placeholder-slate-400 text-base font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50 transition-all resize-none shadow-sm"
              />
            </div>

            {/* FIELD 3: UNGGAH SYARAT DOKUMEN PENDUKUNG */}
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  Unggah Syarat Dokumen Pendukung
                </label>
                <p className="text-xs text-slate-400 mt-0.5">
                  Foto langsung dengan kamera HP atau pilih file (JPG, JPEG, PNG, PDF maks. 5MB).
                </p>
              </div>

              {/* Upload Item 1: KTP */}
              <div className="relative border-2 border-dashed border-slate-700 hover:border-amber-400/80 rounded-xl bg-[#101D3D]/90 p-4 transition-all">
                <input
                  type="file"
                  id="upload-ktp"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={(e) => handleFileChange('ktp', e)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-900/60 flex items-center justify-center text-blue-300 shrink-0">
                      {files.ktp ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      ) : (
                        <Upload className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {files.ktp ? files.ktp.name : 'Scan / Foto KTP Asli'}
                      </p>
                      <p className="text-xs text-slate-400">
                        {files.ktp ? `${(files.ktp.size / 1024).toFixed(1)} KB` : 'Wajib (KTP pemohon)'}
                      </p>
                    </div>
                  </div>
                  {files.ktp ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        removeFile('ktp');
                      }}
                      className="pointer-events-auto w-8 h-8 rounded-full bg-rose-900/80 hover:bg-rose-800 text-rose-200 flex items-center justify-center shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="text-xs text-amber-400 font-bold bg-amber-400/10 px-2.5 py-1 rounded-md shrink-0">
                      Pilih File
                    </span>
                  )}
                </div>
              </div>

              {/* Upload Item 2: KK */}
              <div className="relative border-2 border-dashed border-slate-700 hover:border-amber-400/80 rounded-xl bg-[#101D3D]/90 p-4 transition-all">
                <input
                  type="file"
                  id="upload-kk"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={(e) => handleFileChange('kk', e)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-900/60 flex items-center justify-center text-blue-300 shrink-0">
                      {files.kk ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      ) : (
                        <Upload className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {files.kk ? files.kk.name : 'Scan / Foto Kartu Keluarga (KK)'}
                      </p>
                      <p className="text-xs text-slate-400">
                        {files.kk ? `${(files.kk.size / 1024).toFixed(1)} KB` : 'Wajib (KK pemohon)'}
                      </p>
                    </div>
                  </div>
                  {files.kk ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        removeFile('kk');
                      }}
                      className="pointer-events-auto w-8 h-8 rounded-full bg-rose-900/80 hover:bg-rose-800 text-rose-200 flex items-center justify-center shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="text-xs text-amber-400 font-bold bg-amber-400/10 px-2.5 py-1 rounded-md shrink-0">
                      Pilih File
                    </span>
                  )}
                </div>
              </div>

              {/* Upload Item 3: Surat Pengantar RT/RW */}
              <div className="relative border-2 border-dashed border-slate-700 hover:border-amber-400/80 rounded-xl bg-[#101D3D]/90 p-4 transition-all">
                <input
                  type="file"
                  id="upload-rtrw"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={(e) => handleFileChange('rtRw', e)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-900/60 flex items-center justify-center text-blue-300 shrink-0">
                      {files.rtRw ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      ) : (
                        <Upload className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {files.rtRw ? files.rtRw.name : 'Surat Pengantar RT / RW'}
                      </p>
                      <p className="text-xs text-slate-400">
                        {files.rtRw ? `${(files.rtRw.size / 1024).toFixed(1)} KB` : 'Opsional jika ada'}
                      </p>
                    </div>
                  </div>
                  {files.rtRw ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        removeFile('rtRw');
                      }}
                      className="pointer-events-auto w-8 h-8 rounded-full bg-rose-900/80 hover:bg-rose-800 text-rose-200 flex items-center justify-center shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-300 font-medium bg-slate-800 px-2.5 py-1 rounded-md shrink-0">
                      Pilih File
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* INSTRUCTION NOTE */}
            <p className="text-xs text-slate-300 bg-slate-800/70 p-3 rounded-xl border border-slate-700 leading-relaxed">
              💡 <strong>Catatan:</strong> Surat yang disetujui akan dilengkapi tanda tangan elektronik Kepala Desa Balonggebang dan dapat diunduh langsung dalam format PDF resmi ber-barcode.
            </p>

            {/* SUBMIT BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[52px] rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-base transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Mengirim Berkas...</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-5 h-5 stroke-[2.5]" />
                    <span>Kirim Pengajuan</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </VillageAppLayout>
  );
};
export default AjuanSurat;