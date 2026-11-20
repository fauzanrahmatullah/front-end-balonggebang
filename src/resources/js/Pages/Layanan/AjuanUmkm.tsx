import React, { useState } from 'react';
import { Store, CheckCircle2, AlertCircle, Image as ImageIcon, X } from 'lucide-react';
import { VillageAppLayout } from '@/src/resources/js/Layouts/VillageAppLayout';
import { VillageUser, VillageInfo } from '@/src/types/village';
import { mockDusunList } from '@/src/data/mockData';

export interface AjuanUmkmProps {
  auth?: { user: VillageUser | null };
  villageInfo?: VillageInfo;
  onBack?: () => void;
  onSubmitSuccess?: (data: any) => void;
  onNavigateTab?: (tab: 'beranda' | 'layanan' | 'umkm' | 'akun') => void;
  onOpenLoginModal?: () => void;
}

export const AjuanUmkm: React.FC<AjuanUmkmProps> = ({
  auth,
  villageInfo,
  onBack,
  onSubmitSuccess,
  onNavigateTab,
  onOpenLoginModal,
}) => {
  const [namaUsaha, setNamaUsaha] = useState('');
  const [namaPemilik, setNamaPemilik] = useState(auth?.user?.name || '');
  const [nik, setNik] = useState(auth?.user?.nik || '');
  const [dusun, setDusun] = useState(auth?.user?.dusun || mockDusunList[1]);
  const [kategori, setKategori] = useState('Kuliner');
  const [whatsapp, setWhatsapp] = useState(auth?.user?.phone || '');
  const [kisaranHarga, setKisaranHarga] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [fotoFile, setFotoFile] = useState<File | null>(null);
  const [fotoPreview, setFotoPreview] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. Validasi MIME Type & Ekstensi (Hanya JPG, JPEG, PNG)
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    const isValidExtension = /\.(jpe?g|png)$/i.test(file.name);

    if (!allowedMimeTypes.includes(file.type) || !isValidExtension) {
      setErrorMsg('Format file ditolak! Hanya foto berformat JPG, JPEG, atau PNG yang diperbolehkan.');
      e.target.value = '';
      return;
    }

    // 2. Validasi ukuran maksimal (2 MB)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      setErrorMsg('Ukuran foto terlalu besar. Maksimal 2 MB.');
      e.target.value = '';
      return;
    }

    setErrorMsg('');
    setFotoFile(file);
    setFotoPreview(URL.createObjectURL(file));
  };

  const handleRemoveFoto = (e: React.MouseEvent) => {
    e.preventDefault();
    setFotoFile(null);
    setFotoPreview(null);
    const inputEl = document.getElementById('upload-foto-umkm') as HTMLInputElement | null;
    if (inputEl) inputEl.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!namaUsaha.trim()) {
      setErrorMsg('Nama usaha UMKM wajib diisi.');
      return;
    }
    if (!whatsapp.trim()) {
      setErrorMsg('Nomor WhatsApp aktif wajib diisi agar pembeli dapat menghubungi.');
      return;
    }
    if (!deskripsi.trim()) {
      setErrorMsg('Deskripsi singkat produk/usaha wajib diisi.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedCode = `BLG/UMKM/${new Date().getFullYear()}/${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedCode(generatedCode);
      if (onSubmitSuccess) {
        onSubmitSuccess({
          trackingNumber: generatedCode,
          type: `Pengajuan UMKM (${namaUsaha})`,
          date: 'Baru saja',
          status: 'diproses',
          statusLabel: 'Sedang Diproses',
          notes: 'Berkas dan foto usaha sedang diverifikasi oleh Tim Pengelola UMKM Desa.',
        });
      }
    }, 1200);
  };

  // Blokir akses jika belum login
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
            Untuk menjaga keaslian data pelaku usaha warga desa, Anda wajib masuk menggunakan akun warga sebelum mendaftarkan UMKM.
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
      title="Daftar UMKM Warga"
      subtitle="Promosikan produk usaha warga ke katalog resmi desa"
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
            <h3 className="text-xl font-extrabold text-white">Pendaftaran UMKM Berhasil!</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Pendaftaran usaha <strong>{namaUsaha}</strong> telah masuk ke antrean verifikasi desa.
            </p>
            <div className="p-3 bg-slate-950 rounded-xl border border-amber-400/50 text-amber-400 font-mono font-bold text-lg tracking-wider">
              {submittedCode}
            </div>
            <p className="text-xs text-slate-400">
              Setelah disetujui dalam 1-2 hari kerja, produk usaha Anda akan otomatis tampil di halaman <strong>Katalog UMKM</strong> dan dapat dipesan oleh warga maupun pengunjung luar desa.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab && onNavigateTab('umkm')}
                className="w-full min-h-[50px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base transition-all shadow-md active:scale-95"
              >
                Lihat Katalog UMKM Desa
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmittedCode(null);
                  setNamaUsaha('');
                  setDeskripsi('');
                  setKisaranHarga('');
                  setFotoFile(null);
                  setFotoPreview(null);
                }}
                className="w-full min-h-[48px] rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm transition-all"
              >
                Daftarkan Usaha Lainnya
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3.5 bg-rose-950/80 border border-rose-500/80 text-rose-200 rounded-xl text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* BENEFIT NOTICE */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/15 via-blue-900/30 to-blue-950/40 border border-amber-400/30 text-xs text-slate-200 leading-relaxed">
              ⭐ <strong>Gratis Tanpa Biaya:</strong> UMKM yang terdaftar akan dibantu promosi gratis di website desa dan diprioritaskan saat ada program bantuan modal atau pelatihan UMKM dari Pemkab Nganjuk.
            </div>

            {/* NAMA USAHA */}
            <div className="space-y-1.5">
              <label htmlFor="nama-usaha-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                Nama Usaha / Produk UMKM <span className="text-rose-400">*</span>
              </label>
              <input
                id="nama-usaha-field"
                type="text"
                value={namaUsaha}
                onChange={(e) => setNamaUsaha(e.target.value)}
                placeholder="Contoh: Kripik Tempe Renyah Barokah / Jamu Gendong Asli"
                className="w-full min-h-[50px] px-4 rounded-xl bg-[#132247] border border-slate-700 text-white text-base font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50 transition-all"
              />
            </div>

            {/* PEMILIK & NIK */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="nama-pemilik-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  Nama Pemilik Usaha
                </label>
                <input
                  id="nama-pemilik-field"
                  type="text"
                  value={namaPemilik}
                  onChange={(e) => setNamaPemilik(e.target.value)}
                  placeholder="Nama warga pemilik"
                  className="w-full min-h-[50px] px-4 rounded-xl bg-[#132247] border border-slate-700 text-white text-base font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="nik-pemilik-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  NIK Pemilik
                </label>
                <input
                  id="nik-pemilik-field"
                  type="text"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  placeholder="16 Digit NIK"
                  className="w-full min-h-[50px] px-4 rounded-xl bg-[#132247] border border-slate-700 text-white font-mono text-base font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                />
              </div>
            </div>

            {/* DUSUN & KATEGORI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="dusun-select-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  Dusun Lokasi Usaha
                </label>
                <select
                  id="dusun-select-field"
                  value={dusun}
                  onChange={(e) => setDusun(e.target.value)}
                  className="w-full min-h-[50px] px-4 rounded-xl bg-[#132247] border border-slate-700 text-white text-base font-medium appearance-none focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                >
                  {mockDusunList.filter((d) => d !== 'Semua Dusun').map((d) => (
                    <option key={d} value={d} className="bg-slate-900 text-white">
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="kategori-select-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  Kategori Usaha
                </label>
                <select
                  id="kategori-select-field"
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full min-h-[50px] px-4 rounded-xl bg-[#132247] border border-slate-700 text-white text-base font-medium appearance-none focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                >
                  <option value="Kuliner" className="bg-slate-900 text-white">Kuliner & Makanan</option>
                  <option value="Kerajinan" className="bg-slate-900 text-white">Kerajinan Tangan / Anyaman</option>
                  <option value="Pertanian" className="bg-slate-900 text-white">Pertanian & Hasil Bumi</option>
                  <option value="Olahan" className="bg-slate-900 text-white">Olahan Pangan & Minuman</option>
                  <option value="Jasa" className="bg-slate-900 text-white">Jasa & Pelayanan</option>
                </select>
              </div>
            </div>

            {/* WHATSAPP & KISARAN HARGA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="whatsapp-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  Nomor WhatsApp Usaha <span className="text-rose-400">*</span>
                </label>
                <input
                  id="whatsapp-field"
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="081234567890"
                  className="w-full min-h-[50px] px-4 rounded-xl bg-[#132247] border border-slate-700 text-white font-mono text-base font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="kisaran-harga-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                  Kisaran Harga Produk
                </label>
                <input
                  id="kisaran-harga-field"
                  type="text"
                  value={kisaranHarga}
                  onChange={(e) => setKisaranHarga(e.target.value)}
                  placeholder="Contoh: Rp 15.000 / bungkus"
                  className="w-full min-h-[50px] px-4 rounded-xl bg-[#132247] border border-slate-700 text-white text-base font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                />
              </div>
            </div>

            {/* UPLOAD FOTO PRODUK */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                Unggah Foto Produk / Tempat Usaha
              </label>
              <p className="text-xs text-slate-400">
                Format yang diterima: JPG, JPEG, atau PNG (maks. 2MB).
              </p>
              <div className="relative border-2 border-dashed border-slate-700 hover:border-amber-400/80 rounded-xl bg-[#101D3D] p-4 transition-all">
                <input
                  type="file"
                  id="upload-foto-umkm"
                  accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                  onChange={handleFotoChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                {fotoPreview ? (
                  <div className="flex items-center gap-3 pointer-events-none">
                    <img
                      src={fotoPreview}
                      alt="Preview UMKM"
                      className="w-16 h-16 rounded-lg object-cover border border-amber-400/40"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {fotoFile?.name}
                      </p>
                      <p className="text-xs text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Foto Siap Diunggah
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFoto}
                      className="pointer-events-auto w-8 h-8 rounded-full bg-rose-900/80 text-rose-200 flex items-center justify-center hover:bg-rose-800"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Pilih Foto Produk</p>
                        <p className="text-xs text-slate-400">Ambil foto HP yang jelas & menarik</p>
                      </div>
                    </div>
                    <span className="text-xs text-amber-400 font-bold bg-amber-400/10 px-2.5 py-1 rounded-md">
                      Pilih Foto
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* DESKRIPSI PRODUK */}
            <div className="space-y-1.5">
              <label htmlFor="deskripsi-field" className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                Deskripsi Singkat Produk & Keunggulan <span className="text-rose-400">*</span>
              </label>
              <textarea
                id="deskripsi-field"
                rows={3}
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Ceritakan keistimewaan rasa, bahan baku asli desa, varian rasa, atau cara pemesanan..."
                className="w-full min-h-[90px] p-3.5 rounded-xl bg-[#132247] border border-slate-700 text-white placeholder-slate-400 text-base font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50 resize-none"
              />
            </div>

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
                    <span>Mendaftarkan UMKM...</span>
                  </>
                ) : (
                  <>
                    <Store className="w-5 h-5 stroke-[2.5]" />
                    <span>Daftarkan Usaha Saya</span>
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
export default AjuanUmkm;