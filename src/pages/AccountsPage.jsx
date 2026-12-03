import { useEffect, useState } from "react";

const initialClasses = [
  {
    id: "cls-1",
    name: "XI IPA 2",
    subject: "Matematika",
    code: "KLS-7Q2",
    students: [
      { id: 1, name: "Rara Anggraini", nis: "20261040", team: "Komering", status: "Aktif" },
      { id: 2, name: "Dimas Saputra", nis: "20261041", team: "Ogan", status: "Aktif" },
      { id: 3, name: "Salsabila Putri", nis: "20261042", team: "Lematang", status: "Aktif" },
      { id: 4, name: "Fajar Ramadhan", nis: "20261043", team: "Musi", status: "Belum login" },
      { id: 5, name: "Nadia Kusuma", nis: "20261044", team: "Komering", status: "Aktif" },
      { id: 6, name: "Bagas Pratama", nis: "20261045", team: "Ogan", status: "Aktif" },
      { id: 7, name: "Intan Permata", nis: "20261046", team: "Lematang", status: "Aktif" },
      { id: 8, name: "Rizky Maulana", nis: "20261047", team: "Musi", status: "Aktif" },
    ],
  },
  {
    id: "cls-2",
    name: "X IPA 1",
    subject: "Matematika",
    code: "KLS-4M8",
    students: [
      { id: 9, name: "Aulia Rahma", nis: "20261048", team: "Komering", status: "Aktif" },
      { id: 10, name: "Bima Sakti", nis: "20261049", team: "Ogan", status: "Belum login" },
    ],
  },
  {
    id: "cls-3",
    name: "XI IPA 1",
    subject: "Matematika",
    code: "KLS-9T5",
    students: [
      { id: 11, name: "Citra Kirana", nis: "20261050", team: "Lematang", status: "Aktif" },
    ],
  },
];

const teamList = ["Komering", "Ogan", "Lematang", "Musi"];

export default function AccountsPage({ isTeacher }) {
  const [classes, setClasses] = useState(() => {
    try {
      const saved = localStorage.getItem("dolan_classes");
      return saved ? JSON.parse(saved) : initialClasses;
    } catch {
      return initialClasses;
    }
  });

  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || "");
  const [showAddClass, setShowAddClass] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [newClassSubject, setNewClassSubject] = useState("Matematika");

  const [showStudentForm, setShowStudentForm] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [studentName, setStudentName] = useState("");
  const [studentNis, setStudentNis] = useState("");
  const [studentTeam, setStudentTeam] = useState("Komering");

  useEffect(() => {
    localStorage.setItem("dolan_classes", JSON.stringify(classes));
  }, [classes]);

  const activeClass =
    classes.find((cls) => cls.id === selectedClassId) || classes[0];

  function generateCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let result = "KLS-";
    for (let i = 0; i < 3; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  function handleAddClass(e) {
    e.preventDefault();
    if (!newClassName.trim()) return alert("Masukkan nama kelas!");

    const created = {
      id: "cls-" + Date.now(),
      name: newClassName.trim(),
      subject: newClassSubject.trim() || "Umum",
      code: generateCode(),
      students: [],
    };

    setClasses([...classes, created]);
    setSelectedClassId(created.id);
    setNewClassName("");
    setShowAddClass(false);
  }

  function handleEditClass() {
    if (!activeClass) return;
    const updatedName = window.prompt("Ubah nama kelas:", activeClass.name);
    if (!updatedName || !updatedName.trim()) return;

    setClasses(
      classes.map((cls) =>
        cls.id === activeClass.id ? { ...cls, name: updatedName.trim() } : cls
      )
    );
  }

  function handleRandomizeTeams() {
    if (!activeClass || activeClass.students.length === 0) return;

    const shuffled = [...activeClass.students].sort(() => Math.random() - 0.5);
    const updatedStudents = activeClass.students.map((student) => {
      const idx = shuffled.findIndex((s) => s.id === student.id);
      return { ...student, team: teamList[idx % teamList.length] };
    });

    setClasses(
      classes.map((cls) =>
        cls.id === activeClass.id ? { ...cls, students: updatedStudents } : cls
      )
    );
  }

  function openAddStudent() {
    setEditingStudentId(null);
    setStudentName("");
    setStudentNis("");
    setStudentTeam("Komering");
    setShowStudentForm(true);
  }

  function openEditStudent(student) {
    setEditingStudentId(student.id);
    setStudentName(student.name);
    setStudentNis(student.nis);
    setStudentTeam(student.team);
    setShowStudentForm(true);
  }

  function handleSaveStudent(e) {
    e.preventDefault();
    if (!studentName.trim() || !studentNis.trim()) {
      return alert("Lengkapi nama dan NIS siswa!");
    }

    const updatedStudents = editingStudentId
      ? activeClass.students.map((s) =>
          s.id === editingStudentId
            ? { ...s, name: studentName.trim(), nis: studentNis.trim(), team: studentTeam }
            : s
        )
      : [
          ...activeClass.students,
          {
            id: Date.now(),
            name: studentName.trim(),
            nis: studentNis.trim(),
            team: studentTeam,
            status: "Belum login",
          },
        ];

    setClasses(
      classes.map((cls) =>
        cls.id === activeClass.id ? { ...cls, students: updatedStudents } : cls
      )
    );
    setShowStudentForm(false);
  }

  function handleDeleteStudent(studentId) {
    if (!window.confirm("Hapus siswa ini dari kelas?")) return;
    setClasses(
      classes.map((cls) =>
        cls.id === activeClass.id
          ? {
              ...cls,
              students: cls.students.filter((s) => s.id !== studentId),
            }
          : cls
      )
    );
  }

  return (
    <section className="class-page">
      {/* Header Halaman */}
      <div className="page-top-header">
        <h1>Kelas & siswa</h1>
        <p>
          Siswa bergabung ke kelas dengan kode kelas. Tim default dipakai otomatis di Rebut Sawah.
        </p>
      </div>

      {/* Layout 2 Kolom: Daftar Kelas (Kiri) & Tabel Siswa (Kanan) */}
      <div className="class-layout">
        {/* Kolom Kiri: Kelas Saya */}
        <div className="class-list-col">
          <div className="class-list-header">
            <h3>Kelas saya</h3>
            {isTeacher && (
              <button
                className="primary-button small-btn"
                onClick={() => setShowAddClass(!showAddClass)}
              >
                + Kelas
              </button>
            )}
          </div>

          {showAddClass && (
            <form className="inline-card-form" onSubmit={handleAddClass}>
              <input
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="Nama kelas (misal: XII IPA 1)"
              />
              <input
                value={newClassSubject}
                onChange={(e) => setNewClassSubject(e.target.value)}
                placeholder="Mata pelajaran"
              />
              <div className="form-actions">
                <button className="primary-button small-btn" type="submit">
                  Simpan
                </button>
                <button
                  className="secondary-button small-btn"
                  type="button"
                  onClick={() => setShowAddClass(false)}
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          <div className="class-cards">
            {classes.map((cls) => (
              <button
                key={cls.id}
                className={
                  cls.id === activeClass?.id ? "class-card active" : "class-card"
                }
                onClick={() => {
                  setSelectedClassId(cls.id);
                  setShowStudentForm(false);
                }}
              >
                <div className="class-card-top">
                  <strong>{cls.name}</strong>
                  <span>{cls.students.length} siswa</span>
                </div>
                <small>
                  Kode bergabung: <b>{cls.code}</b>
                </small>
              </button>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: Detail Kelas & Tabel Siswa */}
        {activeClass && (
          <div className="content-card class-detail-col">
            <div className="detail-header">
              <h2>{activeClass.name}</h2>
              <p>
                {activeClass.subject} · {activeClass.students.length} siswa · kode bergabung{" "}
                <strong>{activeClass.code}</strong>
              </p>

              {isTeacher && (
                <div className="toolbar-actions">
                  <button className="outline-btn" onClick={handleEditClass}>
                    Edit kelas
                  </button>
                  <button
                    className="outline-btn"
                    onClick={() =>
                      alert("Fitur Impor CSV siap digunakan untuk file daftar siswa (.csv).")
                    }
                  >
                    Impor CSV
                  </button>
                  <button className="outline-btn" onClick={handleRandomizeTeams}>
                    Bagi tim acak
                  </button>
                  <button className="primary-button" onClick={openAddStudent}>
                    + Tambah siswa
                  </button>
                </div>
              )}
            </div>

            {/* Form Tambah / Edit Siswa */}
            {showStudentForm && (
              <form className="student-inline-form" onSubmit={handleSaveStudent}>
                <input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Nama lengkap siswa"
                />
                <input
                  value={studentNis}
                  onChange={(e) => setStudentNis(e.target.value)}
                  placeholder="NIS (misal: 20261051)"
                />
                <select
                  value={studentTeam}
                  onChange={(e) => setStudentTeam(e.target.value)}
                >
                  {teamList.map((team) => (
                    <option key={team} value={team}>
                      Tim {team}
                    </option>
                  ))}
                </select>
                <button className="primary-button small-btn" type="submit">
                  Simpan
                </button>
                <button
                  className="secondary-button small-btn"
                  type="button"
                  onClick={() => setShowStudentForm(false)}
                >
                  Batal
                </button>
              </form>
            )}

            {/* Tabel Siswa */}
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama</th>
                    <th>NIS</th>
                    <th>Tim default</th>
                    <th>Akun</th>
                    {isTeacher && <th>Aksi</th>}
                  </tr>
                </thead>
                <tbody>
                  {activeClass.students.map((student, index) => (
                    <tr key={student.id}>
                      <td>{index + 1}</td>
                      <td>
                        <strong>{student.name}</strong>
                      </td>
                      <td>{student.nis}</td>
                      <td>
                        <span className={`team-pill ${student.team.toLowerCase()}`}>
                          {student.team}
                        </span>
                      </td>
                      <td>
                        <span
                          className={
                            student.status === "Aktif"
                              ? "status-active-text"
                              : "status-pending-text"
                          }
                        >
                          {student.status}
                        </span>
                      </td>
                      {isTeacher && (
                        <td>
                          <div className="item-actions">
                            <button
                              className="outline-btn small-btn"
                              onClick={() => openEditStudent(student)}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-outline-btn small-btn"
                              onClick={() => handleDeleteStudent(student.id)}
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>

              {activeClass.students.length === 0 && (
                <p className="empty-text">
                  Belum ada siswa di kelas ini. Klik "+ Tambah siswa" untuk menambahkan.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}