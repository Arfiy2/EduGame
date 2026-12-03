import { useState } from "react";

export default function ReportPage({ scores, questions, accounts, setPage }) {
  const [selectedClass, setSelectedClass] = useState("XI IPA 2");
  const [selectedQuiz, setSelectedQuiz] = useState("Semua kuis");
  const [selectedPeriod, setSelectedPeriod] = useState("November 2026");

  // Menghitung metrik dari data asli jika ada, atau memakai nilai default desain
  const totalSesi = scores.length > 0 ? scores.length : 12;
  const rataRata =
    scores.length > 0
      ? Math.round(scores.reduce((acc, item) => acc + item.score, 0) / scores.length)
      : 71;

  const siswaList = accounts.filter((acc) => acc.role !== "guru");
  const totalSiswa = siswaList.length > 0 ? siswaList.length : 32;
  const siswaAktif =
    scores.length > 0
      ? Math.min(totalSiswa, new Set(scores.map((s) => s.email)).size)
      : 30;
  const partisipasi =
    totalSiswa > 0 ? Math.round((siswaAktif / totalSiswa) * 100) : 94;

  // Data grafik level Bloom C1 - C5
  const bloomStats = [
    { level: "C1", percent: 88, color: "blue" },
    { level: "C2", percent: 79, color: "blue" },
    { level: "C3", percent: 64, color: "blue" },
    { level: "C4", percent: 48, color: "orange" },
    { level: "C5", percent: 35, color: "orange" },
  ];

  // Daftar siswa perlu perhatian (mengambil siswa dengan nilai rendah dari scores, atau data contoh)
  const lowScores = scores.filter((s) => s.score < 70);
  const attentionStudents =
    lowScores.length > 0
      ? lowScores.map((s) => ({
          initials: s.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
          name: s.name,
          note: "Skor di bawah target ketuntasan kelas",
          score: s.score,
        }))
      : [
          {
            initials: "BP",
            name: "Bagas Pratama",
            note: "Akurasi C3 rendah, sering menjawab di 2 detik pertama",
            score: 48,
          },
          {
            initials: "IP",
            name: "Intan Permata",
            note: "Tidak ikut 3 sesi terakhir",
            score: "—",
          },
          {
            initials: "FR",
            name: "Fajar Ramadhan",
            note: "Skor turun 15 poin dalam 2 minggu",
            score: 55,
          },
          {
            initials: "RM",
            name: "Rizky Maulana",
            note: "Benar di C1–C2, hampir selalu salah di C4",
            score: 58,
          },
        ];

  // Daftar soal paling sulit
  const hardestQuestions = [
    {
      id: 1,
      question: "Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?",
      bloom: "C4",
      correct: "31%",
      distractor: "Jawaban 20 minggu (lupa nilai awal)",
    },
    {
      id: 2,
      question: "Model mana yang cocok untuk pertumbuhan bakteri: aritmetika atau geometri?",
      bloom: "C5",
      correct: "35%",
      distractor: "Aritmetika",
    },
    {
      id: 3,
      question: "Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?",
      bloom: "C3",
      correct: "52%",
      distractor: "100 (lupa suku pertama)",
    },
  ];

  function handleExport(type) {
    alert(`Mengekspor laporan kelas ${selectedClass} (${selectedPeriod}) ke format ${type}...`);
  }

  return (
    <section className="dolan-report-page">
      {/* Header Atas & Tombol Ekspor */}
      <div className="report-top-bar">
        <div>
          <h1>Laporan</h1>
          <p>Capaian kelas per level Bloom, dari semua sesi yang sudah selesai.</p>
        </div>
        <div className="export-buttons">
          <button
            className="outline-button"
            onClick={() => handleExport("Excel (.xlsx)")}
          >
            Ekspor Excel
          </button>
          <button
            className="primary-button"
            onClick={() => handleExport("PDF (.pdf)")}
          >
            Ekspor PDF
          </button>
        </div>
      </div>

      {/* Kotak Filter Kelas, Kuis, Periode */}
      <div className="filter-bar-card">
        <div className="filter-item">
          <label>Kelas</label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="XI IPA 2">XI IPA 2</option>
            <option value="XI IPA 1">XI IPA 1</option>
            <option value="X MIPA 3">X MIPA 3</option>
          </select>
        </div>

        <div className="filter-item wide">
          <label>Kuis</label>
          <select
            value={selectedQuiz}
            onChange={(e) => setSelectedQuiz(e.target.value)}
          >
            <option value="Semua kuis">Semua kuis</option>
            {[...new Set(questions.map((q) => q.category))].map((cat) => (
              <option key={cat} value={cat}>
                Kuis {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <label>Periode</label>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="November 2026">November 2026</option>
            <option value="Oktober 2026">Oktober 2026</option>
            <option value="September 2026">September 2026</option>
          </select>
        </div>
      </div>

      {/* 4 Kartu Statistik Ringkasan */}
      <div className="report-kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Sesi dimainkan</span>
          <strong className="kpi-value">{totalSesi}</strong>
          <small className="kpi-sub">4 sesi per minggu</small>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">Rata-rata skor</span>
          <strong className="kpi-value">{rataRata}</strong>
          <small className="kpi-sub green">+6 dari Oktober</small>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">Partisipasi</span>
          <strong className="kpi-value">{partisipasi}%</strong>
          <small className="kpi-sub">
            {siswaAktif} dari {totalSiswa} siswa aktif
          </small>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">Akurasi soal HOTS</span>
          <strong className="kpi-value">44%</strong>
          <small className="kpi-sub orange">Di bawah target 60%</small>
        </div>
      </div>

      {/* Baris Tengah: Grafik Batang Bloom & Siswa Perlu Perhatian */}
      <div className="report-middle-grid">
        {/* Kiri: Grafik Batang */}
        <div className="content-card chart-card">
          <h2>Akurasi turun tajam mulai level C4</h2>
          <p className="card-subtitle">
            Persentase jawaban benar per level Bloom, {selectedClass}, {selectedPeriod}
          </p>

          <div className="bloom-chart-area">
            {bloomStats.map((item) => (
              <div className="bloom-col" key={item.level}>
                <span className="bloom-percent">{item.percent}%</span>
                <div className="bloom-bar-track">
                  <div
                    className={`bloom-bar-fill ${item.color}`}
                    style={{ height: `${item.percent * 2.1}px` }}
                  ></div>
                </div>
                <span className="bloom-label">{item.level}</span>
              </div>
            ))}
          </div>

          <div className="suggestion-callout">
            Saran: tambah 2–3 soal C4 per sesi, dan pakai Rebut Sawah supaya soal
            analisis dikerjakan berdiskusi.
          </div>
        </div>

        {/* Kanan: Siswa Perlu Perhatian */}
        <div className="content-card attention-card">
          <h2>Siswa perlu perhatian</h2>

          <div className="attention-list">
            {attentionStudents.map((student, index) => (
              <div className="attention-item" key={index}>
                <div className="student-initials">{student.initials}</div>
                <div className="student-detail">
                  <strong>{student.name}</strong>
                  <small>{student.note}</small>
                </div>
                <span className="student-low-score">{student.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bawah: Tabel Soal Paling Sulit */}
      <div className="content-card">
        <h2>Soal paling sulit</h2>

        <div className="table-wrap">
          <table className="hard-questions-table">
            <thead>
              <tr>
                <th>Soal</th>
                <th>Bloom</th>
                <th>Benar</th>
                <th>Pengecoh terbanyak</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {hardestQuestions.map((q) => (
                <tr key={q.id}>
                  <td className="q-text-cell">{q.question}</td>
                  <td>
                    <span className="bloom-tag">{q.bloom}</span>
                  </td>
                  <td>
                    <strong className="danger-percent">{q.correct}</strong>
                  </td>
                  <td className="distractor-cell">{q.distractor}</td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      className="link-action"
                      onClick={() => setPage && setPage("questions")}
                    >
                      Tinjau soal
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}