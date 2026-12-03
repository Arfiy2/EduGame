import { useState } from "react";

const defaultSessions = [
  {
    id: 1,
    title: "Pemanasan Bab 3",
    subtitle: "Bab 3 · Barisan dan deret · mode Latihan",
    template: "Speed Clash",
    templateColor: "orange",
    className: "XI IPA 2",
    schedule: "Hari ini, 07.30",
    status: "Berlangsung",
    actionLabel: "Buka di smartboard",
    actionStyle: "teal",
    chapter: "Bab 3 · Barisan dan deret",
    mode: "Latihan",
    questionCount: 10,
  },
  {
    id: 2,
    title: "Turnamen fungsi",
    subtitle: "Bab 2 · Fungsi · mode Arena",
    template: "Rebut Sawah",
    templateColor: "green",
    className: "X IPA 1",
    schedule: "Kamis 3 Des, 09.00",
    status: "Terjadwal",
    actionLabel: "Mulai sekarang",
    actionStyle: "blue-soft",
    chapter: "Bab 2 · Fungsi",
    mode: "Arena",
    questionCount: 15,
  },
  {
    id: 3,
    title: "Remedial Bab 3",
    subtitle: "Bab 3 · Barisan dan deret · mode Latihan",
    template: "Speed Clash",
    templateColor: "orange",
    className: "XI IPA 2",
    schedule: "Jumat 4 Des, 10.15",
    status: "Terjadwal",
    actionLabel: "Mulai sekarang",
    actionStyle: "blue-soft",
    chapter: "Bab 3 · Barisan dan deret",
    mode: "Latihan",
    questionCount: 10,
  },
  {
    id: 4,
    title: "Kuis gerak manusia",
    subtitle: "Sistem gerak manusia · mode Latihan",
    template: "Speed Clash",
    templateColor: "orange",
    className: "XI IPA 2",
    schedule: "Senin 30 Nov, 08.00",
    status: "Selesai",
    actionLabel: "Lihat laporan",
    actionStyle: "blue-soft",
    chapter: "Sistem gerak manusia",
    mode: "Latihan",
    questionCount: 10,
  },
  {
    id: 5,
    title: "Rebut Sawah eksponen",
    subtitle: "Bab 1 · Eksponen dan logaritma · mode Arena",
    template: "Rebut Sawah",
    templateColor: "green",
    className: "X IPA 1",
    schedule: "Belum dijadwalkan",
    status: "Draf",
    actionLabel: "Lanjutkan",
    actionStyle: "blue-soft",
    chapter: "Bab 1 · Eksponen dan logaritma",
    mode: "Arena",
    questionCount: 12,
  },
];

export default function SessionsPage({
  sessions: externalSessions,
  setSessions: setExternalSessions,
  startQuiz,
  setPage,
}) {
  const [internalSessions, setInternalSessions] = useState(defaultSessions);
  const sessions = externalSessions ?? internalSessions;
  const setSessions = setExternalSessions ?? setInternalSessions;

  const [view, setView] = useState("list"); // "list" | "form"
  const [filter, setFilter] = useState("Semua");
  const [editingId, setEditingId] = useState(null);

  // State Form Buat / Edit Sesi
  const [title, setTitle] = useState("");
  const [className, setClassName] = useState("XI IPA 2");
  const [chapter, setChapter] = useState("Bab 3 · Barisan dan deret");
  const [questionCount, setQuestionCount] = useState(10);
  const [template, setTemplate] = useState("Speed Clash");
  const [mode, setMode] = useState("Latihan");
  const [schedule, setSchedule] = useState("Hari ini, 10.00");

  const berlangsungCount = sessions.filter((s) => s.status === "Berlangsung").length;
  const terjadwalCount = sessions.filter((s) => s.status === "Terjadwal").length;
  const selesaiCount = sessions.filter((s) => s.status === "Selesai").length;
  const drafCount = sessions.filter((s) => s.status === "Draf").length;

  const filteredSessions =
    filter === "Semua"
      ? sessions
      : sessions.filter((s) => s.status === filter);

  function openCreateForm() {
    setEditingId(null);
    setTitle("");
    setClassName("XI IPA 2");
    setChapter("Bab 3 · Barisan dan deret");
    setQuestionCount(10);
    setTemplate("Speed Clash");
    setMode("Latihan");
    setSchedule("Hari ini, 10.00");
    setView("form");
  }

  function openEditForm(item) {
    setEditingId(item.id);
    setTitle(item.title);
    setClassName(item.className);
    setChapter(item.chapter || "Bab 3 · Barisan dan deret");
    setQuestionCount(item.questionCount || 10);
    setTemplate(item.template);
    setMode(item.mode || "Latihan");
    setSchedule(item.schedule);
    setView("form");
  }

  function handleSaveSession(launchNow = false) {
    const cleanTitle = title.trim() || `${template} - ${className}`;
    const isGreenTemplate =
      template === "Rebut Sawah" || template === "Territory Grid";

    const updatedItem = {
      id: editingId || Date.now(),
      title: cleanTitle,
      subtitle: `${chapter} · mode ${mode}`,
      template,
      templateColor: isGreenTemplate ? "green" : "orange",
      className,
      schedule: launchNow ? "Hari ini, Sekarang" : schedule || "Belum dijadwalkan",
      status: launchNow ? "Berlangsung" : "Terjadwal",
      actionLabel: launchNow ? "Buka di smartboard" : "Mulai sekarang",
      actionStyle: launchNow ? "teal" : "blue-soft",
      chapter,
      mode,
      questionCount: Number(questionCount) || 10,
    };

    if (editingId) {
      setSessions(sessions.map((s) => (s.id === editingId ? updatedItem : s)));
    } else {
      setSessions([updatedItem, ...sessions]);
    }

    setView("list");
    if (launchNow && typeof startQuiz === "function") {
      startQuiz();
    }
  }

  function handleDelete(id) {
    if (window.confirm("Hapus sesi ini?")) {
      setSessions(sessions.filter((item) => item.id !== id));
    }
  }

  function handleDuplicate(item) {
    const copy = {
      ...item,
      id: Date.now(),
      title: `${item.title} (Salinan)`,
      schedule: "Belum dijadwalkan",
      status: "Draf",
      actionLabel: "Lanjutkan",
      actionStyle: "blue-soft",
    };
    setSessions([copy, ...sessions]);
  }

  function handleAction(item) {
    if (item.status === "Selesai") {
      setPage("report");
    } else if (item.status === "Draf") {
      openEditForm(item);
    } else {
      startQuiz();
    }
  }

  const tabs = [
    { key: "Semua", label: `Semua (${sessions.length})` },
    { key: "Berlangsung", label: `Berlangsung (${berlangsungCount})` },
    { key: "Terjadwal", label: `Terjadwal (${terjadwalCount})` },
    { key: "Selesai", label: `Selesai (${selesaiCount})` },
    { key: "Draf", label: `Draf (${drafCount})` },
  ];

  // TAMPILAN FORM BUAT / EDIT SESI
  if (view === "form") {
    return (
      <section className="sessions-wrapper">
        <button className="back-link" onClick={() => setView("list")}>
          ← Kembali ke daftar sesi game
        </button>

        <div className="sessions-header-card">
          <div>
            <h1>{editingId ? "Edit sesi game" : "Buat sesi game"}</h1>
            <p>Atur materi, template permainan, dan mode sebelum ditampilkan ke kelas.</p>
          </div>
        </div>

        <div className="content-card">
          <h3>1 · Pilih materi</h3>
          <div className="step-grid-3" style={{ marginTop: "12px" }}>
            <label>
              Kelas
              <select value={className} onChange={(e) => setClassName(e.target.value)}>
                <option>XI IPA 2</option>
                <option>XI IPA 1</option>
                <option>X IPA 1</option>
                <option>X IPA 2</option>
              </select>
            </label>

            <label>
              Bab
              <select value={chapter} onChange={(e) => setChapter(e.target.value)}>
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
              Judul Sesi
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Pemanasan Bab 3"
              />
            </label>
            <label>
              Jadwal
              <input
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                placeholder="Contoh: Kamis 3 Des, 09.00"
              />
            </label>
          </div>
        </div>

        <div className="content-card">
          <h3>2 · Pilih template game</h3>
          <div className="template-grid" style={{ marginTop: "12px" }}>
            <div
              className={`template-box ${template === "Speed Clash" ? "selected" : ""}`}
              onClick={() => setTemplate("Speed Clash")}
            >
              <div className="template-top">
                <strong>Speed Clash</strong>
                <span className="tag-badge orange">MVP</span>
              </div>
              <p>Tercepat menjawab benar dapat poin terbanyak. Buzzer di HP siswa.</p>
              <small className="blue-meta">C1–C2 · individu</small>
            </div>

            <div
              className={`template-box ${template === "Territory Grid" ? "selected" : ""}`}
              onClick={() => setTemplate("Territory Grid")}
            >
              <div className="template-top">
                <strong>Territory Grid</strong>
                <span className="tag-badge green">Bonus</span>
              </div>
              <p>Tim merebut petak papan di smartboard. Petak sulit bernilai lebih tinggi.</p>
              <small className="blue-meta">C2–C3 · tim</small>
            </div>

            <div
              className={`template-box ${template === "Coin Wager" ? "selected" : ""}`}
              onClick={() => setTemplate("Coin Wager")}
            >
              <div className="template-top">
                <strong>Coin Wager</strong>
                <span className="tag-badge gray">Semester depan</span>
              </div>
              <p>Siswa mempertaruhkan koin sesuai keyakinan sebelum jawaban dibuka.</p>
              <small className="blue-meta">C4–C5 · metakognisi</small>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h3>3 · Mode permainan</h3>
          <div className="mode-toggle-row" style={{ marginTop: "12px" }}>
            <button
              type="button"
              className={mode === "Latihan" ? "mode-pill active" : "mode-pill"}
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

        <div className="dark-launch-bar">
          <div>
            <span>Siap: </span>
            <strong>
              {template} · mode {mode} · {questionCount} soal {chapter.split("·")[0].trim()}
            </strong>
          </div>
          <div className="launch-actions">
            <button
              type="button"
              className="secondary-dark-btn"
              onClick={() => handleSaveSession(false)}
            >
              Simpan Sesi
            </button>
            <button
              type="button"
              className="orange-launch-btn"
              onClick={() => handleSaveSession(true)}
            >
              Tampilkan di smartboard
            </button>
          </div>
        </div>
      </section>
    );
  }

  // TAMPILAN DAFTAR SESI GAME
  return (
    <section className="sessions-wrapper">
      <div className="sessions-header-card">
        <div>
          <h1>Sesi game</h1>
          <p>
            Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard saat pelajaran dimulai.
          </p>
        </div>
        <button className="primary-button" onClick={openCreateForm}>
          + Buat sesi
        </button>
      </div>

      {/* Ringkasan Status */}
      <div className="session-summary-grid">
        <div className="summary-pill-card">
          <span className="summary-num green">{berlangsungCount}</span>
          <div>
            <strong>Berlangsung</strong>
            <small>Sedang dimainkan</small>
          </div>
        </div>
        <div className="summary-pill-card">
          <span className="summary-num blue">{terjadwalCount}</span>
          <div>
            <strong>Terjadwal</strong>
            <small>Minggu ini</small>
          </div>
        </div>
        <div className="summary-pill-card">
          <span className="summary-num orange">{drafCount}</span>
          <div>
            <strong>Draf</strong>
            <small>Belum lengkap</small>
          </div>
        </div>
      </div>

      {/* Tab Filter */}
      <div className="filter-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={filter === tab.key ? "filter-tab active" : "filter-tab"}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabel Daftar Sesi */}
      <div className="content-card session-table-card">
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
                  <td>
                    <div className="session-title">{item.title}</div>
                    <div className="session-sub">{item.subtitle}</div>
                  </td>
                  <td>
                    <span className={`template-badge ${item.templateColor}`}>
                      {item.template}
                    </span>
                  </td>
                  <td className="class-cell">{item.className}</td>
                  <td>{item.schedule}</td>
                  <td>
                    <span className={`status-badge ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="session-actions">
                      <button
                        className={
                          item.actionStyle === "teal"
                            ? "action-btn teal"
                            : "action-btn soft"
                        }
                        onClick={() => handleAction(item)}
                      >
                        {item.actionLabel}
                      </button>
                      <button
                        className="action-btn ghost"
                        onClick={() => openEditForm(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="action-btn ghost"
                        onClick={() => handleDuplicate(item)}
                      >
                        Duplikat
                      </button>
                      <button
                        className="action-btn danger-soft"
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