const validatePassword = (value: string) => {
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value);
  if (!hasNumber || !hasSymbol) {
    return "Password harus mengandung angka & simbol";
  }
  return true;
};

export const formRules = {
  fullName: { required: "Nama lengkap wajib diisi" },
  username: {
    required: "Username wajib diisi",
    minLength: { value: 6, message: "Minimal 6 karakter" },
    maxLength: { value: 20, message: "Maksimal 20 karakter" },
  },
  email: {
    required: "Email wajib diisi",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Format email tidak valid",
    },
  },
  password: {
    required: "Password wajib diisi",
    minLength: { value: 8, message: "Password harus 8+ karakter" },
    validate: validatePassword,
  },
  age: {
    required: "Umur wajib diisi",
    min: { value: 18, message: "Minimal 18 tahun" },
    max: { value: 100, message: "Maksimal 100 tahun" },
    valueAsNumber: true, // Otomatis mengubah string input menjadi number
  },
  ticketType: { required: "Anda harus memilih tipe tiket" },
  inGameRole: { required: "Role In-Game wajib dipilih" },
  websiteUrl: {
    pattern: {
      value: /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})(\/\S*)?$/,
      message: "Format URL tidak valid",
    },
  },
  agreeToTerms: { required: "Anda harus menyetujui syarat dan ketentuan" },
};
