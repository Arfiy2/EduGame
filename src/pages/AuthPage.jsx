export default function AuthPage({
  isRegister,
  setIsRegister,
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  login,
  register,
}) {
  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={isRegister ? register : login}>
        <div className="brand-logo-large">❖</div>
        <h1>DOLAN</h1>
        <p>Ubah bab pelajaran menjadi arena kuis kelas</p>

        {isRegister && (
          <label>
            Nama lengkap
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama lengkap"
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
          />
        </label>

        <button className="primary-button full-width" type="submit">
          {isRegister ? "Daftar Sekarang" : "Masuk ke DOLAN"}
        </button>

        <p className="switch-auth">
          {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}
          <button
            type="button"
            className="text-button"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Daftar"}
          </button>
        </p>

        <div className="demo-info">
          <strong>Akun Guru Demo</strong>
          <span>Email: guru@edugame.com</span>
          <span>Password: guru12345</span>
        </div>
      </form>
    </main>
  );
}