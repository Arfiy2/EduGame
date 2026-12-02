export default function HomePage({
  user,
  isTeacher,
  questions,
  accounts,
  scores,
  startQuiz,
  setPage,
}) {
  return (
    <section className="home-container">
      {/* Hero Banner Utama */}
      <div className="hero-banner">
        <div className="hero-text">
          <h1>Ubah bab jadi arena kelas</h1>
          <p>Halo, {user.name}! Siap memulai sesi belajar interaktif hari ini?</p>
          <button
            className="primary-button hero-btn"
            onClick={isTeacher ? () => setPage("questions") : startQuiz}
          >
            <span>{isTeacher ? "Kelola bank soal" : "Buat sesi game"}</span>
            <span className="circle-arrow">→</span>
          </button>
        </div>

        {/* Ilustrasi Grid Petak ala DOLAN */}
        <div className="hero-grid-art" aria-hidden="true">
          <div className="tile purple">A</div>
          <div className="tile soft-blue"></div>
          <div className="tile gray"></div>
          <div className="tile orange">B</div>
          <div className="tile gray"></div>
          <div className="tile blue-star">★</div>
          <div className="tile gray"></div>
          <div className="tile orange-light"></div>
          <div className="tile green">C</div>
          <div className="tile gray"></div>
          <div className="tile pink-light"></div>
          <div className="tile pink">D</div>
        </div>
      </div>

      {/* 3 Kartu Statistik */}
      <div className="stats-row">
        <div className="dolan-stat-card">
          <div className="stat-icon-box orange">☰</div>
          <div>
            <strong>Total soal</strong>
            <small>Tersedia di bank soal</small>
            <div className="progress-line orange"></div>
            <span className="stat-highlight orange">{questions.length} soal</span>
          </div>
        </div>

        <div className="dolan-stat-card">
          <div className="stat-icon-box green">✓</div>
          <div>
            <strong>Sesi selesai</strong>
            <small>Riwayat kuis dikerjakan</small>
            <div className="progress-line green"></div>
            <span className="stat-highlight green">{scores.length} sesi</span>
          </div>
        </div>

        <div className="dolan-stat-card">
          <div className="stat-icon-box blue">★</div>
          <div>
            <strong>Peserta kelas</strong>
            <small>Peran: {isTeacher ? "Guru" : "Siswa"}</small>
            <div className="progress-line blue"></div>
            <span className="stat-highlight blue">{accounts.length} akun</span>
          </div>
        </div>
      </div>

      {/* Kartu Pilihan Mode Game */}
      <div className="mode-list">
        <div className="mode-card">
          <div className="mode-badge orange">SC</div>
          <div className="mode-info">
            <h3>Speed Clash</h3>
            <p>Adu cepat menjawab soal pilihan ganda. Cocok untuk pemanasan kelas.</p>
            <button className="teal-button" onClick={startQuiz}>
              Pakai
            </button>
          </div>
        </div>

        <div className="mode-card">
          <div className="mode-badge purple">TG</div>
          <div className="mode-info">
            <h3>Bank Soal & Latihan</h3>
            <p>Latihan mandiri atau kelola daftar soal berdasarkan mata pelajaran.</p>
            <button
              className="teal-button"
              onClick={() => setPage(isTeacher ? "questions" : "leaderboard")}
            >
              {isTeacher ? "Buka Bank Soal" : "Lihat Peringkat"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}