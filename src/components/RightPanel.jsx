export default function RightPanel({ totalQuestions, totalScores, totalAccounts }) {
  return (
    <aside className="right-panel">
      <div className="panel-group">
        <div className="panel-header">
          <h3>Notifikasi</h3>
          <span>→</span>
        </div>

        <div className="info-card">
          <div className="badge-box green">✓</div>
          <div>
            <strong>Bank soal aktif</strong>
            <small>{totalQuestions} soal siap dimainkan</small>
          </div>
        </div>

        <div className="info-card">
          <div className="badge-box orange">!</div>
          <div>
            <strong>Sesi selesai</strong>
            <small>{totalScores} riwayat pengerjaan kuis</small>
          </div>
        </div>

        <div className="info-card">
          <div className="badge-box blue">👥</div>
          <div>
            <strong>Kelas terhubung</strong>
            <small>{totalAccounts} akun terdaftar di sistem</small>
          </div>
        </div>
      </div>

      <div className="panel-group">
        <div className="panel-header">
          <h3>Tips hari ini</h3>
          <span>→</span>
        </div>

        <div className="tip-box">
          <div className="tip-play">▶</div>
          <div>
            <strong>Campur level soal</strong>
            <p>
              Sisipkan soal analisis di antara soal dasar supaya siswa tidak hanya adu cepat.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}