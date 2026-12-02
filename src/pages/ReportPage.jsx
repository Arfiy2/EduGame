export default function ReportPage({ scores, questions, accounts }) {
  const totalSesi = scores.length;
  const rataRata =
    totalSesi > 0
      ? Math.round(scores.reduce((acc, item) => acc + item.score, 0) / totalSesi)
      : 0;
  const skorTertinggi =
    totalSesi > 0 ? Math.max(...scores.map((item) => item.score)) : 0;

  return (
    <section className="report-container">
      {/* Ringkasan Statistik Laporan */}
      <div className="stats-row">
        <div className="dolan-stat-card">
          <div className="stat-icon-box blue">📊</div>
          <div>
            <strong>Rata-rata Nilai</strong>
            <small>Dari {totalSesi} sesi selesai</small>
            <span className="stat-highlight blue">{rataRata} poin</span>
          </div>
        </div>

        <div className="dolan-stat-card">
          <div className="stat-icon-box green">🏆</div>
          <div>
            <strong>Skor Tertinggi</strong>
            <small>Pencapaian terbaik kelas</small>
            <span className="stat-highlight green">{skorTertinggi} poin</span>
          </div>
        </div>

        <div className="dolan-stat-card">
          <div className="stat-icon-box orange">📝</div>
          <div>
            <strong>Cakupan Materi</strong>
            <small>{accounts.length} peserta terdaftar</small>
            <span className="stat-highlight orange">{questions.length} soal aktif</span>
          </div>
        </div>
      </div>

      {/* Tabel Peringkat & Riwayat */}
      <div className="content-card">
        <div className="section-heading">
          <div>
            <h2>Laporan Hasil Kuis</h2>
            <p>Rekapitulasi peringkat dan skor seluruh peserta.</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Peringkat</th>
                <th>Nama Peserta</th>
                <th>Email</th>
                <th>Nilai</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[...scores]
                .sort((a, b) => b.score - a.score)
                .map((item, index) => (
                  <tr key={item.id}>
                    <td>
                      <strong>#{index + 1}</strong>
                    </td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>
                      <span className="score-pill">{item.score}</span>
                    </td>
                    <td>
                      <span
                        className={
                          item.score >= 75 ? "status-pass" : "status-remedial"
                        }
                      >
                        {item.score >= 75 ? "Tuntas" : "Perlu Latihan"}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {scores.length === 0 && (
            <p className="empty-text">
              Belum ada data laporan. Selesaikan sesi game untuk melihat hasil di sini.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}