export default function RegistrationForm() {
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

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-group">
              <label className="input-label">Nama Lengkap</label>
              <input
                type="text"
                className="input-field"
                placeholder="John Doe"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Username (In-Game)</label>
              <input
                type="text"
                className="input-field"
                placeholder="ProPlayer123"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="johndoe@email.com"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Password Akun</label>
              <input
                type="password"
                className="input-field"
                placeholder="********"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Umur</label>
              <input type="number" className="input-field" placeholder="18" />
            </div>

            <div className="input-group">
              <label className="input-label">Kategori Tiket</label>
              <select className="p-3 pr-12 rounded-lg bg-esport-bg text-esport-text border border-esport-muted/30 focus:outline-none focus:border-esport-primary focus:shadow-[0_0_10px_rgba(0,229,255,0.3)] transition-all">
                <option value="">Pilih Kategori</option>
                <option value="peserta">Peserta Turnamen (Player)</option>
                <option value="vip">VIP Spectator (Front Row)</option>
                <option value="reguler">Reguler Spectator</option>
              </select>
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
                    name="inGameRole"
                    value={role}
                    className="accent-esport-primary w-4 h-4"
                  />
                  <span className="text-esport-text/80 text-sm">{role}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">
              Link Portofolio / Profil Steam{" "}
              <span className="text-esport-muted text-xs">(Opsional)</span>
            </label>
            <input
              type="url"
              className="input-field"
              placeholder="https://steamcommunity.com/id/..."
            />
          </div>

          <div className=" flex flex-col gap-1 mt-6 border-t border-esport-muted/20 pt-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 accent-esport-primary rounded bg-esport-bg border-esport-muted/30 focus:ring-esport-primary"
              />
              <span className="text-sm text-esport-muted">
                Saya menyetujui semua aturan turnamen dan kebijakan privasi yang
                berlaku.
              </span>
            </label>
          </div>

          <button
            type="button"
            className="w-full mt-8 py-3 px-6 rounded-lg font-bold text-esport-bg bg-esport-primary hover:bg-[#00c9e0] hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300 transform active:scale-95 uppercase tracking-widest"
          >
            Daftar Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}
