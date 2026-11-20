import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, KeyRound, PhoneCall, X } from 'lucide-react';
import { VillageEmblem } from '@/src/components/VillageEmblem';
import { VillageUser } from '@/src/types/village';
import { LOGIN_ERROR_MESSAGE, validateLoginInput } from '@/src/utils/authValidation';

export interface LoginProps {
  status?: string;
  errors?: { username?: string; password?: string };
  registeredAccounts?: Array<{
    username: string;
    password: string;
    user: VillageUser;
  }>;
  onLoginSuccess?: (user: VillageUser) => void;
  onGoToRegister?: () => void;
  onContinueAsGuest?: () => void;
}

export const Login: React.FC<LoginProps> = ({
  status,
  errors,
  registeredAccounts = [],
  onLoginSuccess,
  onGoToRegister,
  onContinueAsGuest,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState(
    errors?.username || errors?.password || ''
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const validation = validateLoginInput({ username, password });
    if (!validation.valid) {
      setErrorMsg(LOGIN_ERROR_MESSAGE);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const cleanUser = username.trim().toLowerCase();

      // Check demo credentials or any registered accounts passed via props
      const matched = registeredAccounts.find(
        (acc) => acc.username.toLowerCase() === cleanUser && acc.password === password
      );

      if (matched && onLoginSuccess) {
        onLoginSuccess(matched.user);
        return;
      }

      if (
        (cleanUser === 'warga' && password === 'balonggebang') ||
        (cleanUser === 'ryoon' && password === '12345678')
      ) {
        if (onLoginSuccess) {
          onLoginSuccess({
            id: 1,
            name: 'R. YOON',
            nik: '3518042508930002',
            phone: '081389012345',
            dusun: 'Dusun Balonggebang Krajan',
            rt: '02',
            rw: '01',
            isVerified: true,
          });
        }
        return;
      }

      setErrorMsg(LOGIN_ERROR_MESSAGE);
    }, 450);
  };

  return (
    <div className="min-h-screen bg-[#070E1E] text-white flex flex-col justify-between relative overflow-hidden px-5 py-5 sm:px-8">
      {/* Subtle geometric arc ornaments matching UI mockup */}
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

      {/* Top Portal Header */}
      <header className="relative z-10 w-full max-w-md mx-auto flex items-center gap-3 pt-1">
        <VillageEmblem size={44} />
        <div className="min-w-0">
          <p className="text-sm font-extrabold tracking-wider text-white uppercase leading-tight truncate">
            PORTAL DESA BALONGGEBANG
          </p>
          <p className="text-[11px] font-medium text-slate-300 uppercase tracking-tight truncate">
            Kecamatan Gondang, Nganjuk, Jawa Timur.
          </p>
        </div>
      </header>

      {/* Main Login Form */}
      <main className="relative z-10 w-full max-w-md mx-auto my-auto py-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase mb-4">
          MASUK
        </h1>

        {status && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-sm">
            {status}
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-xl bg-[#2D1824] border border-rose-400/40 text-rose-100 text-sm flex items-start gap-2.5 leading-snug shadow-md"
          >
            <AlertCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{errorMsg}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* USERNAME */}
          <div className="space-y-1">
            <label
              htmlFor="login-username"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              USERNAME
            </label>
            <input
              id="login-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan Username"
              className="w-full min-h-[48px] py-2 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white placeholder-slate-400 text-base font-medium focus:outline-none transition-colors"
            />
          </div>

          {/* PASSWORD */}
          <div className="space-y-1">
            <label
              htmlFor="login-password"
              className="block text-xs font-bold uppercase tracking-wider text-slate-100"
            >
              PASSWORD
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan Password"
                className="w-full min-h-[48px] py-2 pr-12 bg-transparent border-b-2 border-slate-500 focus:border-amber-400 text-white placeholder-slate-400 text-base font-medium focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-slate-300 hover:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-lg"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex justify-end pt-0.5">
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="min-h-[36px] px-1 text-xs font-bold uppercase tracking-wide text-blue-400 hover:text-amber-300 transition-colors"
              >
                Lupa Password?
              </button>
            </div>
          </div>

          {/* PRIMARY BUTTON: MASUK */}
          <div className="pt-1 space-y-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[50px] rounded-2xl bg-gradient-to-b from-[#64748B] to-[#3B475C] hover:from-[#72839B] hover:to-[#475569] text-white font-bold text-base shadow-lg border border-slate-300/35 active:scale-[0.98] disabled:opacity-60 transition-all flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-amber-400/50"
            >
              {isSubmitting ? 'Memeriksa...' : 'Masuk'}
            </button>

            <p className="text-center text-sm font-medium text-slate-300">
              Belum Punya Akun?
            </p>

            {/* SECONDARY BUTTON: DAFTAR */}
            <button
              type="button"
              onClick={onGoToRegister}
              className="w-full min-h-[48px] rounded-2xl bg-[#0A1328]/80 hover:bg-slate-800/90 border border-slate-400/70 text-white font-bold text-base active:scale-[0.98] transition-all flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-amber-400/40"
            >
              Daftar
            </button>
          </div>
        </form>

        {/* Subtle Demo Hint for Testing */}
        <p className="mt-3 text-center text-xs text-slate-400">
          Demo Warga: username <span className="font-mono text-amber-300">warga</span> · password{' '}
          <span className="font-mono text-amber-300">balonggebang</span>
        </p>
      </main>

      {/* Bottom Guest Link */}
      <footer className="relative z-10 w-full max-w-md mx-auto flex justify-center pb-1">
        <button
          type="button"
          onClick={onContinueAsGuest}
          className="min-h-[44px] px-4 text-sm font-semibold text-slate-300 hover:text-amber-300 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-xl"
        >
          Lanjutkan Sebagai Pengunjung
        </button>
      </footer>

      {/* Modal Lupa Password */}
      {showForgotModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm bg-[#0D1A36] border border-blue-500/30 rounded-2xl p-5 text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
                <KeyRound className="w-5 h-5" />
                <span>Bantuan Lupa Password</span>
              </div>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                aria-label="Tutup bantuan password"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Demi keamanan data kependudukan (NIK), pemulihan password akun warga dilakukan melalui verifikasi petugas Balai Desa Balonggebang.
            </p>
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1">
              <p>1. Siapkan foto KTP/KK asli Anda.</p>
              <p>2. Hubungi Admin Desa lewat WhatsApp atau datang langsung ke loket pelayanan.</p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Admin%20Desa%20Balonggebang,%20saya%20membutuhkan%20bantuan%20reset%20password%20akun%20warga."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Hubungi Admin Desa (WhatsApp)</span>
              </a>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="w-full min-h-[44px] rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
