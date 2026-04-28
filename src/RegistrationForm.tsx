import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { formRules } from "./form-rules";

type FormInputs = {
  fullName: string;
  username: string;
  email: string;
  password: string;
  age: number;
  ticketType: string;
  websiteUrl?: string;
  inGameRole: string;
  agreeToTerms: boolean;
};

export default function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormInputs>();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitterInfo, setSubmitterInfo] = useState({ name: "", group: "" });

  useEffect(() => {
    let timer: number;
    if (isSubmitted) {
      timer = setTimeout(() => setIsSubmitted(false), 3000);
    }
    return () => clearTimeout(timer);
  }, [isSubmitted]);

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    console.log("data:", JSON.stringify(data, null, 2));

    const groupName = `Group Sandyakala`;
    setSubmitterInfo({ name: data.fullName, group: groupName });

    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-esport-surface rounded-xl shadow-2xl p-8 border border-esport-primary/20">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-esport-primary">
            Registrasi Turnamen E-Sport
          </h1>
          <p className="text-esport-muted mt-2">
            Daftarkan dirimu dan buktikan siapa yang terbaik!
          </p>
        </div>

        {isSubmitted && (
          <div className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500 text-green-400 text-center font-bold animate-pulse">
            Registrasi Berhasil, {submitterInfo.name} - {submitterInfo.group}!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-group">
              <label className="input-label">Nama Lengkap</label>
              <input
                type="text"
                className={`input-field  ${errors.fullName ? "border-esport-error" : "border-esport-muted/30"}`}
                placeholder="John Doe"
                {...register("fullName", formRules.fullName)}
              />
              {errors.fullName && (
                <span className="text-esport-error text-xs">
                  {errors.fullName.message}
                </span>
              )}
            </div>

            <div className="input-group">
              <label className="input-label">Username (In-Game)</label>
              <input
                type="text"
                className={`input-field  ${errors.username ? "border-esport-error" : "border-esport-muted/30"}`}
                placeholder="ProPlayer123"
                {...register("username", formRules.username)}
              />
              {errors.username && (
                <span className="text-esport-error text-xs">
                  {errors.username.message}
                </span>
              )}
            </div>

            <div className="input-group">
              <label className="input-label">Email</label>
              <input
                type="email"
                className={`input-field  ${errors.email ? "border-esport-error" : "border-esport-muted/30"}`}
                placeholder="johndoe@email.com"
                {...register("email", formRules.email)}
              />
              {errors.email && (
                <span className="text-esport-error text-xs">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="input-group">
              <label className="input-label">Password Akun</label>
              <input
                type="password"
                className={`input-field  ${errors.password ? "border-esport-error" : "border-esport-muted/30"}`}
                placeholder="********"
                {...register("password", formRules.password)}
              />
              {errors.password && (
                <span className="text-esport-error text-xs">
                  {errors.password.message}
                </span>
              )}
            </div>

            <div className="input-group">
              <label className="input-label">Umur</label>
              <input
                type="number"
                className={`input-field  ${errors.age ? "border-esport-error" : "border-esport-muted/30"}`}
                placeholder="18"
                {...register("age", formRules.age)}
              />
              {errors.age && (
                <span className="text-esport-error text-xs">
                  {errors.age.message}
                </span>
              )}
            </div>

            <div className="input-group">
              <label className="input-label">Kategori Tiket</label>
              <select
                {...register("ticketType", formRules.ticketType)}
                className={`input-field  ${errors.ticketType ? "border-esport-error" : "border-esport-muted/30"}`}
              >
                <option value="">Pilih Kategori</option>
                <option value="peserta">Peserta Turnamen (Player)</option>
                <option value="vip">VIP Spectator (Front Row)</option>
                <option value="reguler">Reguler Spectator</option>
              </select>
              {errors.ticketType && (
                <span className="text-esport-error text-xs">
                  {errors.ticketType.message}
                </span>
              )}
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Role In-Game (Spesialisasi)</label>
            <div className="flex flex-wrap gap-4 mt-2">
              {[
                "Jungler",
                "Roamer",
                "Gold Laner",
                "EXP Laner",
                "Mid Laner",
              ].map((role) => (
                <label
                  key={role}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    value={role}
                    className="accent-esport-primary w-4 h-4"
                    {...register("inGameRole", formRules.inGameRole)}
                  />
                  <span className="text-esport-text/80 text-sm">{role}</span>
                </label>
              ))}
            </div>
            {errors.inGameRole && (
              <span className="text-esport-error text-xs">
                {errors.inGameRole.message}
              </span>
            )}
          </div>

          <div className="input-group">
            <label className="input-label">
              Link Portofolio / Profil Steam{" "}
              <span className="text-esport-muted text-xs">(Opsional)</span>
            </label>
            <input
              type="url"
              className={`input-field  ${errors.websiteUrl ? "border-esport-error" : "border-esport-muted/30"}`}
              placeholder="https://example.com/id/..."
              {...register("websiteUrl", formRules.websiteUrl)}
            />
            {errors.websiteUrl && (
              <span className="text-esport-error text-xs">
                {errors.websiteUrl.message}
              </span>
            )}
          </div>

          <div className=" flex flex-col gap-1 mt-6 border-t border-esport-muted/20 pt-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 accent-esport-primary rounded bg-esport-bg border-esport-muted/30 focus:ring-esport-primary"
                {...register("agreeToTerms", formRules.agreeToTerms)}
              />
              <span className="text-sm text-esport-muted">
                Saya menyetujui semua aturan turnamen dan kebijakan privasi yang
                berlaku.
              </span>
            </label>
            {errors.agreeToTerms && (
              <span className="text-esport-error text-xs">
                {errors.agreeToTerms.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="cursor-pointer w-full mt-8 py-3 px-6 rounded-lg font-bold text-esport-bg bg-esport-primary hover:bg-[#00c9e0] hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300 transform active:scale-95 uppercase tracking-widest"
          >
            Daftar Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}
