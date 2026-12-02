import { useState } from "react";

export default function GameSessionPage({
  sessions,
  setSessions,
  startQuiz,
  setPage,
}) {
  const [view, setView] = useState("list"); // "list" | "form"
  const [filterTab, setFilterTab] = useState("Semua");
  const [editingSessionId, setEditingSessionId] = useState(null);

  // State Form Buat/Edit Sesi
  const [title, setTitle] = useState("");
  const [className, setClassName] = useState("XI IPA 2");
  const [chapter, setChapter] = useState("Bab 3 · Barisan dan deret");
  const [questionCount, setQuestionCount] = useState(10);
  const [template, setTemplate] = useState("Speed Clash");
  const [mode, setMode] = useState("Latihan");
  const [schedule, setSchedule] = useState("Hari ini, 09.00");

  // Hitung statistik status
  const countBerlangsung = sessions.filter((s) => s.status === "Berlangsung").length;
  const countTerjadwal = sessions.filter((s) => s.status === "Terjadwal").length;
  const countSelesai = sessions.filter((s) => s.status === "Selesai").length;
  const countDraf = sessions.filter((s) => s.status === "Draf").length;

  const filteredSessions =
    filterTab === "Semua"
      ? sessions
      : sessions.filter((s) => s.status === filterTab);

  function openCreateForm() {
    setEditingSessionId(null);
    setTitle("");
    setClassName("XI IPA 2");
    setChapter("Bab 3 · Barisan dan deret");
    setQuestionCount(10);
    setTemplate("Speed Clash");
    setMode("Latihan");
    setSchedule("Hari ini, 09.00");
    setView("form");
  }

  function openEditForm(item) {
    setEditingSessionId(item.id);
    setTitle(item.title);
    setClassName(item.className);
    setChapter(item.chapter);
    setQuestionCount(item.questionCount || 10);
    setTemplate(item.template);
    setMode(item.mode);
    setSchedule(item.schedule);
    setView("form");
  }

  function handleDuplicate(item) {
    const duplicated = {
      ...item,
      id: Date.now(),
      title: `${item.title} (Salinan)`,
      status: "Draf",
      schedule: "Belum dijadwalkan",
    };
    setSessions([duplicated, ...sessions]);
  }

  function handleDelete(id) {
    if (window.confirm("Hapus sesi game ini?")) {
      setSessions(sessions.filter((s) => s.id !== id));
    }
  }

  function handleSaveAndLaunch(launchNow = true) {
    const sessionTitle =
      title.trim() || `${template} - ${chapter.split("·")[0].trim()}`;

    const newSessionData = {
      id: editingSessionId || Date.now(),
      title: sessionTitle,
      chapter,
      template,
      className,
      schedule: launchNow ? "Hari ini, Sekarang" : schedule,
      status: launchNow ? "Berlangsung" : "Terjadwal",
      mode,
      questionCount: Number(questionCount) || 10,
    };

    if (editingSessionId) {
      setSessions(
        sessions.map((s) => (s.id === editingSessionId ? newSessionData : s))
      );
    } else {
      setSessions([newSessionData, ...sessions]);
    }

    if (launchNow) {
      startQuiz();
    } else {
      setView("list");
    }
  }

  // TAMPILAN 2: FORM BUAT / EDIT SESI GAME
  if (view === "form") {
    return (
      <section className="session-form-page">
        <button className="back-link" onClick={() => setView("list")}>
          ← Kembali ke daftar sesi
        </button>

        <div className="form-page-header">
          <h1>{editingSessionId ? "Edit sesi game" : "Buat sesi game"}</h1>
        </div>

        {/* Langkah 1: Pilih Materi */}
        <div className="step-card">
          <h3>1 · Pilih materi</h3>
          <div className="step-grid-3">
            <label>
              Kelas
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
              >
                <option>XI IPA 2</option>
                <option>XI IPA 1</option>
                <option>X IPA 1</option>
                <option>X IPA 2</option>
              </select>
            </label>

            <label>
              Bab
              <select
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
              >
                <option>Bab 3 · Barisan dan deret</option>
                <option>Bab 2 · Fungsi</option>
                <option>Bab 1 · Eksponen dan logaritma</option>
                <option>Sistem gerak manusia</option>
              </select>
            </label>

            <label>
              Jumlah soal
              <input
                type="number"
                min="1"
                max="50"
                value={questionCount}
                onChange={(e) => setQuestionCount(e.target.value)}
              />
            </label>
          </div>

          <div className="step-grid-2" style={{ marginTop: "12px" }}>
            <label>
              Nama Sesi (Opsional)
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Pemanasan Bab 3"
              />
            </label>
            <label>
              Jadwal Pelaksanaan
              <input
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                placeholder="Contoh: Kamis 3 Des, 09.00"
              />
            </label>
          </div>
        </div>

        {/* Langkah 2: Pilih Template Game */}
        <div className="step-card">
          <h3>2 · Pilih template game</h3>
          <div className="template-grid">
            <div
              className={`template-box ${
                template === "Speed Clash" ? "selected" : ""
              }`}
              onClick={() => setTemplate("Speed Clash")}
            >
              <div className="template-top">
                <strong>Speed Clash</strong>
                <span className="tag-badge orange">MVP</span>
              </div>
              <p>
                Tercepat menjawab benar dapat poin terbanyak. Buzzer di HP siswa.
              </p>
              <small className="blue-meta">C1–C2 · individu</small>
            </div>

            <div
              className={`template-box ${
                template === "Territory Grid" ? "selected" : ""
              }`}
              onClick={() => setTemplate("Territory Grid")}
            >
              <div className="template-top">
                <strong>Territory Grid</strong>
                <span className="tag-badge green">Bonus</span>
              </div>
              <p>
                Tim merebut petak papan di smartboard. Petak sulit bernilai lebih tinggi.
              </p>
              <small className="blue-meta">C2–C3 · tim</small>
            </div>

            <div
              className={`template-box ${
                template === "Coin Wager" ? "selected" : ""
              }`}
              onClick={() => setTemplate("Coin Wager")}
            >
              <div className="template-top">
                <strong>Coin Wager</strong>
                <span className="tag-badge gray">Semester depan</span>
              </div>
              <p>
                Siswa mempertaruhkan koin sesuai keyakinan sebelum jawaban dibuka.
              </p>
              <small className="blue-meta">C4–C5 · metakognisi</small>
            </div>
          </div>
        </div>

        {/* Langkah 3: Mode Permainan */}
        <div className="step-card">
          <h3>3 · Mode permainan</h3>
          <div className="mode-toggle-row">
            <button
              type="button"
              className={
                mode === "Latihan" ? "mode-pill active" : "mode-pill"
              }
              onClick={() => setMode("Latihan")}
            >
              Latihan · semua siswa main sampai akhir
            </button>
            <button
              type="button"
              className={mode === "Arena" ? "mode-pill active" : "mode-pill"}
              onClick={() => setMode("Arena")}
            >
              Arena · eliminasi + revival
            </button>
          </div>
        </div>

        {/* Bar Ringkasan Gelap di Bawah */}
        <div className="dark-launch-bar">
          <div>
            <span>Siap: </span>
            <strong>
              {template} · mode {mode} · {questionCount} soal{" "}
              {chapter.split("·")[0].trim()}
            </strong>
          </div>
          <div className="launch-actions">
            <button
              type="button"
              className="secondary-dark-btn"
              onClick={() => handleSaveAndLaunch(false)}
            >
              Simpan Jadwal
            </button>
            <button
              type="button"
              className="orange-launch-btn"
              onClick={() => handleSaveAndLaunch(true)}
            >
              Tampilkan di smartboard
            </button>
          </div>
        </div>
      </section>
    );
  }

  // TAMPILAN 1: DAFTAR SESI GAME
  return (
    <section className="session-list-page">
      {/* Header Atas */}
      <div className="session-header">
        <div>
          <h1>Sesi game</h1>
          <p>
            Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard
            saat pelajaran dimulai.
          </p>
        </div>
        <button className="primary-button" onClick={openCreateForm}>
          + Buat sesi
        </button>
      </div>

      {/* 3 Kartu Status Ringkas */}
      <div className="stats-row">
        <div className="dolan-stat-card">
          <div className="stat-icon-box green">{countBerlangsung}</div>
          <div>
            <strong>Berlangsung</strong>
            <small>Sedang dimainkan</small>
          </div>
        </div>

        <div className="dolan-stat-card">
          <div className="stat-icon-box blue">{countTerjadwal}</div>
          <div>
            <strong>Terjadwal</strong>
            <small>Minggu ini</small>
          </div>
        </div>

        <div className="dolan-stat-card">
          <div className="stat-icon-box orange">{countDraf}</div>
          <div>
            <strong>Draf</strong>
            <small>Belum lengkap</small>
          </div>
        </div>
      </div>

      {/* Filter Tab */}
      <div className="filter-tabs">
        {[
          { key: "Semua", label: `Semua (${sessions.length})` },
          { key: "Berlangsung", label: `Berlangsung (${countBerlangsung})` },
          { key: "Terjadwal", label: `Terjadwal (${countTerjadwal})` },
          { key: "Selesai", label: `Selesai (${countSelesai})` },
          { key: "Draf", label: `Draf (${countDraf})` },
        ].map((tab) => (
          <button
            key={tab.key}
            className={filterTab === tab.key ? "tab-pill active" : "tab-pill"}
            onClick={() => setFilterTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabel Daftar Sesi */}
      <div className="content-card table-card">
        <div className="table-wrap">
          <table className="session-table">
            <thead>
              <tr>
                <th>Sesi</th>
                <th>Template</th>
                <th>Kelas</th>
                <th>Jadwal</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredSessions.map((item) => (
                <tr key={item.id}>
                  <td className="session-title-cell">
                    <strong>{item.title}</strong>
                    <small>
                      {item.chapter} · mode {item.mode}
                    </small>
                  </td>
                  <td>
                    <span
                      className={`template-pill ${
                        item.template === "Speed Clash" ? "orange" : "green"
                      }`}
                    >
                      {item.template}
                    </span>
                  </td>
                  <td>
                    <strong>{item.className}</strong>
                  </td>
                  <td>{item.schedule}</td>
                  <td>
                    <span
                      className={`status-badge ${item.status.toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions">
                      {item.status === "Berlangsung" && (
                        <button
                          className="action-btn green"
                          onClick={startQuiz}
                        >
                          Buka di smartboard
                        </button>
                      )}
                      {item.status === "Terjadwal" && (
                        <button
                          className="action-btn blue"
                          onClick={startQuiz}
                        >
                          Mulai sekarang
                        </button>
                      )}
                      {item.status === "Selesai" && (
                        <button
                          className="action-btn outline"
                          onClick={() => setPage("report")}
                        >
                          Lihat laporan
                        </button>
                      )}
                      {item.status === "Draf" && (
                        <button
                          className="action-btn blue"
                          onClick={() => openEditForm(item)}
                        >
                          Lanjutkan
                        </button>
                      )}

                      <button
                        className="action-btn outline"
                        onClick={() => openEditForm(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="action-btn outline"
                        onClick={() => handleDuplicate(item)}
                      >
                        Duplikat
                      </button>
                      <button
                        className="action-btn danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        Hapus
                      </button>
                    </div>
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