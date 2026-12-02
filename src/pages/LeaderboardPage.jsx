export default function LeaderboardPage({ scores }) {
  return (
    <section className="content-card">
      <h2>📊 Laporan & Peringkat</h2>
      <p>Rekapitulasi nilai siswa dari sesi kuis yang telah selesai.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Peringkat</th>
              <th>Nama Peserta</th>
              <th>Email</th>
              <th>Skor Akhir</th>
            </tr>
          </thead>
          <tbody>
            {[...scores]
              .sort((a, b) => b.score - a.score)
              .map((item, index) => (
                <tr key={item.id}>
                  <td>#{index + 1}</td>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.email}</td>
                  <td><span className="score-pill">{item.score}</span></td>
                </tr>
              ))}
          </tbody>
        </table>
        {scores.length === 0 && (
          <p className="empty-text">Belum ada laporan nilai. Mulai sesi game untuk melihat hasil!</p>
        )}
      </div>
    </section>
  );
}