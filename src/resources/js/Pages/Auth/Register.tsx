import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { mockDusunList } from '@/src/data/mockData';
import { VillageUser } from '@/src/types/village';
import { validateRegisterInput } from '@/src/utils/authValidation';

export interface RegisterProps {
  dusunList?: string[];
  onBackToLogin?: () => void;
  onRegisterSuccess?: (payload: { username: string; password: string; user: VillageUser }) => void;
}

export const Register: React.FC<RegisterProps> = ({
  dusunList = mockDusunList.filter((d) => d !== 'Semua Dusun'),
  onBackToLogin,
  onRegisterSuccess,
}) => {
  const [namaLengkap, setNamaLengkap] = useState('');
  const [nik, setNik] = useState('');
  const [nomorHp, setNomorHp] = useState('');
  const [dusun, setDusun] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const validation = validateRegisterInput({
      namaLengkap,
      nik,
      nomorHp,
      dusun,
      username,
      password,
    });

    if (!validation.valid) {
      setErrorMsg(validation.error || 'Mohon lengkapi seluruh data registrasi dengan benar.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onRegisterSuccess) {
        onRegisterSuccess({
          username: username.trim(),
          password,
          user: {
            id: Date.now(),
            name: namaLengkap.trim().toUpperCase(),
            nik: nik.trim(),
            phone: nomorHp.trim(),
            dusun,
            rt: '01',
            rw: '01',
            isVerified: false,
          },
        });
      }
    }, 550);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#070E1E] text-white flex flex-col justify-center px-5 py-8 sm:px-8 relative overflow-hidden">
        {/* Subtle geometric arc ornaments */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed top-0 right-0 w-56 h-56 text-slate-400/10"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="180" cy="20" r="140" stroke="currentColor" strokeWidth="18" />
          <circle cx="180" cy="20" r="95" stroke="currentColor" strokeWidth="18" />
          <circle cx="180" cy="20" r="50" stroke="currentColor" strokeWidth="18" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 w-56 h-56 text-slate-400/10"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="20" cy="180" r="140" stroke="currentColor" strokeWidth="18" />
          <circle cx="20" cy="180" r="95" stroke="currentColor" strokeWidth="18" />
          <circle cx="20" cy="180" r="50" stroke="currentColor" strokeWidth="18" />
        </svg>

        <div className="relative z-10 w-full max-w-md mx-auto space-y-6">
          <div className="rounded-2xl bg-[#0F1830]/95 border border-slate-700/80 p-6 sm:p-8 text-center space-y-4 shadow-2xl">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Registrasi Terkirim
            </h1>

            <div className="flex justify-center">
              <span className="inline-block px-5 py-1.5 rounded-full bg-[#3E3D1C] text-[#FACC15] border border-[#FACC15]/30 text-sm font-bold">
                Menunggu Verifikasi
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed pt-1">
              Data Anda sudah disimpan. Admin akan memeriksa kembali data registrasi. Anda dapat masuk setelah akun berstatus aktif.
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToLogin}
            className="w-full min-h-[52px] rounded-2xl bg-gradient-to-b from-[#64748B] to-[#3B475C] hover:from-[#72839B] hover:to-[#475569] text-white font-bold text-base shadow-lg border border-slate-300/35 active:scale-[0.98] transition-all flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-amber-400/50"
          >
            Kembali ke Halaman Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070E1E] text-white flex flex-col relative overflow-hidden px-5 py-6 sm:px-8">
      {/* Subtle geometric arc ornaments */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 w-56 h-56 text-slate-400/10"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="180" cy="20" r="140" stroke="currentColor" strokeWidth="18" />
        <circle cx="180" cy="20" r="95" stroke="currentColor" strokeWidth="18" />
        <circle cx="180" cy="20" r="50" stroke="currentColor" strokeWidth="18" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 w-56 h-56 text-slate-400/10"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="20" cy="180" r="140" stroke="currentColor" strokeWidth="18" />
        <circle cx="20" cy="180" r="95" stroke="currentColor" strokeWidth="18" />
        <circle cx="20" cy="180" r="50" stroke="currentColor" strokeWidth="18" />
      </svg>

      <div className="relative z-10 w-full max-w-md mx-auto flex-1 flex flex-col">
        {/* Header with Back Button */}
        <header className="flex items-start gap-3 pb-4">
          <button
            type="button"
            onClick={onBackToLogin}
            aria-label="Kembali ke halaman masuk"
            className="w-11 h-11 shrink-0 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-600/70 flex items-center justify-center text-white active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white uppercase leading-tight">
              REGISTRASI AKUN
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-snug">
              Isi data diri Anda. Akun akan aktif setelah diverifikasi oleh admin desa.
            </p>
          </div>
        </header>

        {errorMsg && (
          <div
            role="alert"
            className="mb-4 p-3.5 rounded-xl bg-[#2D1824] border border-rose-400/40 text-rose-100 text-sm flex items-start gap-2.5 leading-snug"
          >
            <AlertCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 flex-1 pb-6" noValidate>
          {/* NAMA LENGKAP */}
          <div className="space-y-1">
            <label
              htmlFor="reg-nama"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              NAMA LENGKAP
            </label>
            <input
              id="reg-nama"
              type="text"
              value={namaLengkap}
              onChange={(e) => setNamaLengkap(e.target.value)}
              placeholder="Masukkan Nama Lengkap"
              className="w-full min-h-[48px] py-2 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white placeholder-slate-400 text-base font-medium focus:outline-none transition-colors"
            />
          </div>

          {/* NIK */}
          <div className="space-y-1">
            <label
              htmlFor="reg-nik"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              NIK
            </label>
            <input
              id="reg-nik"
              type="text"
              inputMode="numeric"
              maxLength={16}
              value={nik}
              onChange={(e) => setNik(e.target.value.replace(/\D/g, ''))}
              placeholder="16 digit NIK"
              className="w-full min-h-[48px] py-2 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white placeholder-slate-400 text-base font-mono font-medium focus:outline-none transition-colors"
            />
          </div>

          {/* NOMOR HP */}
          <div className="space-y-1">
            <label
              htmlFor="reg-hp"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              NOMOR HP
            </label>
            <input
              id="reg-hp"
              type="tel"
              inputMode="tel"
              value={nomorHp}
              onChange={(e) => setNomorHp(e.target.value.replace(/\D/g, ''))}
              placeholder="08xxxxxxxxxx"
              className="w-full min-h-[48px] py-2 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white placeholder-slate-400 text-base font-mono font-medium focus:outline-none transition-colors"
            />
          </div>

          {/* DUSUN */}
          <div className="space-y-1">
            <label
              htmlFor="reg-dusun"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              DUSUN
            </label>
            <select
              id="reg-dusun"
              value={dusun}
              onChange={(e) => setDusun(e.target.value)}
              className="w-full min-h-[48px] py-2 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white text-base font-medium focus:outline-none transition-colors"
            >
              <option value="" disabled className="bg-slate-900 text-slate-400">
                Pilih Dusun
              </option>
              {dusunList.map((item) => (
                <option key={item} value={item} className="bg-slate-900 text-white">
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* USERNAME */}
          <div className="space-y-1">
            <label
              htmlFor="reg-username"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              USERNAME
            </label>
            <input
              id="reg-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Buat Username"
              className="w-full min-h-[48px] py-2 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white placeholder-slate-400 text-base font-medium focus:outline-none transition-colors"
            />
          </div>

          {/* PASSWORD */}
          <div className="space-y-1">
            <label
              htmlFor="reg-password"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              PASSWORD
            </label>
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="w-full min-h-[48px] py-2 pr-12 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white placeholder-slate-400 text-base font-medium focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-slate-300 hover:text-amber-400 rounded-lg"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* SUBMIT BUTTON: DAFTAR */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[52px] rounded-2xl bg-gradient-to-b from-[#64748B] to-[#3B475C] hover:from-[#72839B] hover:to-[#475569] text-white font-bold text-base shadow-lg border border-slate-300/35 active:scale-[0.98] disabled:opacity-60 transition-all flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-amber-400/50"
            >
              {isSubmitting ? 'Menyimpan Data...' : 'Daftar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
