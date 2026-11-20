export interface LoginFormData {
  username: string;
  password: string;
}

export interface RegisterFormData {
  namaLengkap: string;
  nik: string;
  nomorHp: string;
  dusun: string;
  username: string;
  password: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export const LOGIN_ERROR_MESSAGE =
  'Username atau password salah. Periksa kembali data Anda, lalu coba lagi.';

export function validateLoginInput(data: LoginFormData): ValidationResult {
  if (!data.username.trim() || !data.password.trim()) {
    return {
      valid: false,
      error: 'Mohon isi username dan password Anda terlebih dahulu.',
    };
  }
  return { valid: true };
}

export function validateRegisterInput(data: RegisterFormData): ValidationResult {
  if (!data.namaLengkap.trim() || data.namaLengkap.trim().length < 3) {
    return {
      valid: false,
      error: 'Nama lengkap wajib diisi (minimal 3 karakter).',
    };
  }

  const cleanNik = data.nik.replace(/\D/g, '');
  if (cleanNik.length !== 16) {
    return {
      valid: false,
      error: 'NIK harus terdiri dari tepat 16 digit angka.',
    };
  }

  const cleanPhone = data.nomorHp.replace(/\D/g, '');
  if (!cleanPhone.startsWith('08') || cleanPhone.length < 10 || cleanPhone.length > 14) {
    return {
      valid: false,
      error: 'Nomor HP harus dimulai dengan 08 dan terdiri dari 10-14 angka.',
    };
  }

  if (!data.dusun.trim()) {
    return {
      valid: false,
      error: 'Silakan pilih dusun tempat tinggal Anda.',
    };
  }

  const cleanUsername = data.username.trim();
  if (cleanUsername.length < 4 || /\s/.test(cleanUsername)) {
    return {
      valid: false,
      error: 'Username minimal 4 karakter dan tidak boleh mengandung spasi.',
    };
  }

  if (data.password.length < 8) {
    return {
      valid: false,
      error: 'Password minimal harus terdiri dari 8 karakter.',
    };
  }

  return { valid: true };
}
