import { useState } from "react";

const initialSessions = [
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
  },
];

export default function SessionsPage({ startQuiz, setPage }) {
  const [sessions, setSessions] = useState(initialSessions);
  const [filter, setFilter] = useState("Semua");

  const berlangsungCount = sessions.filter((s) => s.status === "Berlangsung").length;
  const terjadwalCount = sessions.filter((s) => s.status === "Terjadwal").length;
  const selesaiCount = sessions.filter((s) => s.status === "Selesai").length;
  const drafCount = sessions.filter((s) => s.status === "Draf").length;

  const filteredSessions =
    filter === "Semua"
      ? sessions
      : sessions.filter((s) => s.status === filter);

  function handleCreateSession() {
    const title = prompt("Nama sesi game baru:");
    if (!title || !title.trim()) return;
    const className = prompt("Kelas (contoh: XI IPA 1):") || "XI IPA 1";

    const newItem = {
      id: Date.now(),
      title: title.trim(),
      subtitle: "Bank soal aktif · mode Latihan",
      template: "Speed Clash",
      templateColor: "orange",
      className,
      schedule: "Hari ini, 10.00",
      status: "Terjadwal",
      actionLabel: "Mulai sekarang",
      actionStyle: "blue-soft",
    };

    setSessions([newItem, ...sessions]);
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
      status: "Draf",
      actionLabel: "Lanjutkan",
      actionStyle: "blue-soft",
    };
    setSessions([copy, ...sessions]);
  }

  function handleAction(item) {
    if (item.status === "Selesai") {
      setPage("report");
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

  return (
    <section className="sessions-wrapper">
      <div className="sessions-header-card">
        <div>
          <h1>Sesi game</h1>
          <p>
            Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard saat pelajaran dimulai.
          </p>
        </div>
        <button className="primary-button" onClick={handleCreateSession}>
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