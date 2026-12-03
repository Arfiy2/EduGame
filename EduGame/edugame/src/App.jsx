
import { useEffect, useState } from "react";
import "./index.css";
import "./App.css";

const initialQuestions = [
  {
    id: 1,
    category: "Matematika",
    question: "Berapakah hasil dari 5 + 7?",
    options: ["10", "11", "12", "13"],
    answer: "12",
  },
  {
    id: 2,
    category: "Bahasa Indonesia",
    question: "Apa antonim dari kata tinggi?",
    options: ["Besar", "Rendah", "Panjang", "Luas"],
    answer: "Rendah",
  },
  {
    id: 3,
    category: "Informatika",
    question: "Apa kepanjangan dari CPU?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User",
    ],
    answer: "Central Processing Unit",
  },
  {
    id: 4,
    category: "Pengetahuan Umum",
    question: "Apa ibu kota Indonesia?",
    options: ["Bandung", "Surabaya", "Jakarta", "Medan"],
    answer: "Jakarta",
  },
];

const demoTeacher = {
  name: "Guru EduQuiz",
  email: "guru@edugame.com",
  password: "guru12345",
  role: "guru",
};

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

const teacherMenu = [
  { id: "home", label: "Beranda", icon: "⌂" },
  { id: "questions", label: "Bank Soal", icon: "▤" },
  { id: "quiz", label: "Sesi Game", icon: "▣" },
  { id: "accounts", label: "Kelas & Siswa", icon: "♧" },
  { id: "leaderboard", label: "Laporan", icon: "▥" },
  { id: "settings", label: "Pengaturan", icon: "⚙" },
];

const studentMenu = [
  { id: "home", label: "Beranda", icon: "⌂" },
  { id: "quiz", label: "Sesi Game", icon: "▣" },
  { id: "leaderboard", label: "Laporan", icon: "▥" },
];

export default function App() {
  const [accounts, setAccounts] = useState(() =>
    readStorage("edu_accounts", [demoTeacher])
  );

  const [questions, setQuestions] = useState(() =>
    readStorage("edu_questions", initialQuestions)
  );

  const [scores, setScores] = useState(() =>
    readStorage("edu_scores", [])
  );

  const [user, setUser] = useState(() =>
    readStorage("edu_user", null)
  );

  const [page, setPage] = useState(() =>
    readStorage("edu_user", null) ? "home" : "login"
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [category, setCategory] = useState("Matematika");
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  const [quizList, setQuizList] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [correctCount, setCorrectCount] = useState(0);

  const [settingsName, setSettingsName] = useState("");
  const [settingsEmail, setSettingsEmail] = useState("");

  const isTeacher = user?.role === "guru";
  const menu = isTeacher ? teacherMenu : studentMenu;

  useEffect(() => {
    localStorage.setItem("edu_accounts", JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem("edu_questions", JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem("edu_scores", JSON.stringify(scores));
  }, [scores]);

  useEffect(() => {
    localStorage.setItem("edu_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    if (user) {
      setSettingsName(user.name);
      setSettingsEmail(user.email);
    }
  }, [user]);

  function login(e) {
    e.preventDefault();

    const found = accounts.find(
      (account) =>
        account.email === email &&
        account.password === password
    );

    if (!found) {
      alert("Email atau password salah!");
      return;
    }

    setUser(found);
    setPage("home");
  }

  function register(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Lengkapi semua data!");
      return;
    }

    if (accounts.some((account) => account.email === email)) {
      alert("Email sudah terdaftar!");
      return;
    }

    const newAccount = {
      name,
      email,
      password,
      role: "siswa",
    };

    setAccounts([...accounts, newAccount]);
    setUser(newAccount);
    setPage("home");
  }

  function logout() {
    setUser(null);
    setPage("login");
    setEmail("");
    setPassword("");
  }

  function resetQuestionForm() {
    setEditingId(null);
    setCategory("Matematika");
    setQuestionText("");
    setOptions(["", "", "", ""]);
    setAnswer("");
  }

  function navigateTo(id) {
    if (id === "addQuestion") {
      resetQuestionForm();
    }

    setPage(id);
  }

  function saveQuestion(e) {
    e.preventDefault();

    if (
      !questionText.trim() ||
      options.some((option) => !option.trim()) ||
      !answer
    ) {
      alert("Lengkapi soal, pilihan jawaban, dan kunci jawaban!");
      return;
    }

    const questionData = {
      id: editingId || Date.now(),
      category,
      question: questionText,
      options,
      answer,
    };

    if (editingId) {
      setQuestions(
        questions.map((item) =>
          item.id === editingId ? questionData : item
        )
      );
      alert("Soal berhasil diperbarui!");
    } else {
      setQuestions([...questions, questionData]);
      alert("Soal berhasil ditambahkan!");
    }

    resetQuestionForm();
    setPage("questions");
  }

  function editQuestion(item) {
    setEditingId(item.id);
    setCategory(item.category);
    setQuestionText(item.question);
    setOptions([...item.options]);
    setAnswer(item.answer);
    setPage("addQuestion");
  }

  function deleteQuestion(id) {
    if (window.confirm("Yakin ingin menghapus soal ini?")) {
      setQuestions(questions.filter((item) => item.id !== id));
    }
  }

  function deleteAccount(accountEmail) {
    if (window.confirm("Yakin ingin menghapus akun ini?")) {
      setAccounts(
        accounts.filter((item) => item.email !== accountEmail)
      );
    }
  }

  function startQuiz() {
    if (questions.length === 0) {
      alert("Belum ada soal yang tersedia.");
      return;
    }

    setQuizList([...questions]);
    setQuizIndex(0);
    setSelected("");
    setCorrectCount(0);
    setPage("quiz");
  }

  function nextQuestion() {
    if (!selected) {
      alert("Pilih jawaban terlebih dahulu!");
      return;
    }

    const current = quizList[quizIndex];
    const newCorrect =
      correctCount + (selected === current.answer ? 1 : 0);

    setCorrectCount(newCorrect);

    if (quizIndex + 1 < quizList.length) {
      setQuizIndex(quizIndex + 1);
      setSelected("");
    } else {
      const finalScore = Math.round(
        (newCorrect / quizList.length) * 100
      );

      setScores([
        ...scores,
        {
          id: Date.now(),
          name: user.name,
          email: user.email,
          score: finalScore,
        },
      ]);

      setPage("result");
    }
  }

  function changeOption(index, value) {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  }

  function saveSettings(e) {
    e.preventDefault();

    if (!settingsName.trim() || !settingsEmail.trim()) {
      alert("Nama dan email tidak boleh kosong!");
      return;
    }

    const emailUsed = accounts.some(
      (account) =>
        account.email === settingsEmail &&
        account.email !== user.email
    );

    if (emailUsed) {
      alert("Email sudah digunakan akun lain!");
      return;
    }

    const updatedUser = {
      ...user,
      name: settingsName,
      email: settingsEmail,
    };

    setAccounts(
      accounts.map((account) =>
        account.email === user.email ? updatedUser : account
      )
    );

    setUser(updatedUser);
    alert("Pengaturan akun berhasil disimpan!");
  }

  if (!user) {
    return (
      <main className="auth-page">
        <form
          className="auth-card"
          onSubmit={isRegister ? register : login}
        >
          <div className="auth-logo">▦</div>
          <h1>EduQuiz</h1>
          <p>Platform belajar dan kuis online</p>

          {isRegister && (
            <label>
              Nama lengkap
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama"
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

          <button className="primary-button" type="submit">
            {isRegister ? "Daftar Sekarang" : "Login"}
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

  const currentMenu = menu.find((item) => item.id === page);

  let pageTitle = currentMenu?.label || "Beranda";

  if (page === "addQuestion") {
    pageTitle = editingId ? "Edit Soal" : "Tambah Soal";
  } else if (page === "quiz") {
    pageTitle = "Sesi Game";
  } else if (page === "result") {
    pageTitle = "Hasil Kuis";
  }

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">▦</div>
          <h2>DOLAN</h2>
        </div>

        <p className="menu-heading">MENU UTAMA</p>

        <nav className="sidebar-nav">
          {menu.map((item) => (
            <button
              key={item.id}
              className={
                page === item.id ||
                (item.id === "questions" && page === "addQuestion")
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => navigateTo(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <strong>{user.name}</strong>
              <small>{isTeacher ? "Guru" : "Siswa"}</small>
            </div>
          </div>

          <button className="logout-button" onClick={logout}>
            ↪ Keluar
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>{pageTitle}</h2>
            <p>Selamat datang di DOLAN!</p>
          </div>

          <div className="topbar-user">
            <span>♟</span>
            {user.name}
          </div>
        </header>

        {/* BERANDA */}
        {page === "home" && (
          <section className="dashboard">
            <div className="welcome-banner">
              <div className="welcome-text">
                <h1>Halo, {user.name}! 👋</h1>
                <p>
                  {isTeacher
                    ? "Kelola soal dan pantau perkembangan siswa."
                    : "Siap belajar dan menguji kemampuanmu hari ini?"}
                </p>

                {!isTeacher && (
                  <button className="banner-button" onClick={startQuiz}>
                    Mulai Kuis <span>→</span>
                  </button>
                )}
              </div>

              <div className="banner-emoji">📚</div>
            </div>

            <div className="dashboard-heading">
              <h2>Ringkasan Dashboard</h2>
              <p>Pantau aktivitas pembelajaran kamu hari ini.</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon orange">▤</div>
                <p>Total Soal</p>
                <h2>{questions.length}</h2>
                <small>Soal tersedia</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">✓</div>
                <p>Sudah Direview</p>
                <h2>{scores.length}</h2>
                <small>Hasil kuis tersimpan</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue">☆</div>
                <p>Soal HOTS</p>
                <h2>25%</h2>
                <small>Target pembelajaran</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon pink">♧</div>
                <p>Total Akun</p>
                <h2>{accounts.length}</h2>
                <small>Pengguna terdaftar</small>
              </div>
            </div>

            <div className="dashboard-columns">
              <div className="dashboard-main-card">
                <div className="section-heading">
                  <div>
                    <h3>Aktivitas Pembelajaran</h3>
                    <p>Kelola aktivitas belajar di sini.</p>
                  </div>
                  <span className="small-tag">EduQuiz</span>
                </div>

                <div className="activity-card">
                  <div className="activity-icon">🎮</div>
                  <div className="activity-info">
                    <h4>Sesi Game</h4>
                    <p>
                      Ajak siswa belajar sambil bermain melalui kuis
                      interaktif.
                    </p>
                  </div>
                  <button
                    className="small-button"
                    onClick={startQuiz}
                  >
                    Mulai
                  </button>
                </div>

                {isTeacher && (
                  <div className="activity-card">
                    <div className="activity-icon">📝</div>
                    <div className="activity-info">
                      <h4>Bank Soal</h4>
                      <p>
                        Kelola pertanyaan dan pilihan jawaban untuk
                        siswa.
                      </p>
                    </div>
                    <button
                      className="small-button"
                      onClick={() => setPage("questions")}
                    >
                      Buka
                    </button>
                  </div>
                )}

                <div className="activity-card">
                  <div className="activity-icon">🏆</div>
                  <div className="activity-info">
                    <h4>Laporan Hasil</h4>
                    <p>
                      Lihat hasil dan peringkat kuis yang sudah
                      dikerjakan.
                    </p>
                  </div>
                  <button
                    className="small-button"
                    onClick={() => setPage("leaderboard")}
                  >
                    Lihat
                  </button>
                </div>
              </div>

              <div className="dashboard-side-card">
                <h3>Informasi</h3>

                <div className="notice-item">
                  <span className="notice-icon green">✓</span>
                  <div>
                    <strong>Soal tersedia</strong>
                    <p>{questions.length} soal siap digunakan</p>
                  </div>
                </div>

                <div className="notice-item">
                  <span className="notice-icon orange">!</span>
                  <div>
                    <strong>Hasil kuis</strong>
                    <p>{scores.length} hasil sudah tersimpan</p>
                  </div>
                </div>

                <div className="notice-item">
                  <span className="notice-icon blue">♧</span>
                  <div>
                    <strong>Pengguna aktif</strong>
                    <p>{accounts.length} akun terdaftar</p>
                  </div>
                </div>

                <div className="tip-card">
                  <span>💡 Tips Hari Ini</span>
                  <p>
                    Belajar akan lebih menyenangkan jika dilakukan
                    secara konsisten.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* BANK SOAL */}
        {page === "questions" && isTeacher && (
          <section className="content-card">
            <div className="section-heading">
              <div>
                <h2>Bank Soal</h2>
                <p>Kelola kumpulan pertanyaan untuk sesi game.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => {
                  resetQuestionForm();
                  setPage("addQuestion");
                }}
              >
                + Tambah Soal
              </button>
            </div>

            <div className="question-summary">
              <span>📚 Total soal: {questions.length}</span>
            </div>

            {questions.length === 0 ? (
              <p>Belum ada soal. Silakan tambahkan soal baru.</p>
            ) : (
              <div className="question-list">
                {questions.map((item, index) => (
                  <article className="question-item" key={item.id}>
                    <div className="question-details">
                      <span className="category-tag">
                        {item.category}
                      </span>
                      <h3>
                        {index + 1}. {item.question}
                      </h3>
                      <p>Jawaban benar: {item.answer}</p>
                    </div>

                    <div className="item-actions">
                      <button
                        className="edit-button"
                        onClick={() => editQuestion(item)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => deleteQuestion(item.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAMBAH DAN EDIT SOAL */}
        {page === "addQuestion" && isTeacher && (
          <section className="content-card">
            <h2>{editingId ? "Edit Soal" : "Tambah Soal Baru"}</h2>
            <p>Isi pertanyaan dan pilihan jawaban di bawah ini.</p>

            <form className="question-form" onSubmit={saveQuestion}>
              <label>
                Kategori
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Matematika</option>
                  <option>Bahasa Indonesia</option>
                  <option>Informatika</option>
                  <option>Pengetahuan Umum</option>
                </select>
              </label>

              <label>
                Pertanyaan
                <textarea
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Tuliskan pertanyaan..."
                />
              </label>

              <h3>Pilihan Jawaban</h3>

              {options.map((option, index) => (
                <label key={index}>
                  Pilihan {String.fromCharCode(65 + index)}
                  <input
                    value={option}
                    onChange={(e) =>
                      changeOption(index, e.target.value)
                    }
                    placeholder={`Masukkan pilihan ${String.fromCharCode(
                      65 + index
                    )}`}
                  />
                </label>
              ))}

              <label>
                Jawaban Benar
                <select
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                >
                  <option value="">Pilih jawaban benar</option>
                  {options.filter(Boolean).map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  {editingId ? "Simpan Perubahan" : "Simpan Soal"}
                </button>

                <button
                  className="secondary-button"
                  type="button"
                  onClick={resetQuestionForm}
                >
                  Reset
                </button>
              </div>
            </form>
          </section>
        )}

        {/* SESI GAME */}
        {page === "quiz" && quizList.length === 0 && (
          <section className="game-start-card">
            <div className="game-illustration">🎮</div>
            <h2>Mulai Sesi Game</h2>
            <p>
              Uji kemampuanmu dengan mengerjakan soal-soal yang
              tersedia di DOLAN.
            </p>
            <div className="game-info">
              <span>📝 {questions.length} soal tersedia</span>
              <span>⭐ Kumpulkan nilai terbaikmu</span>
            </div>
            <button className="primary-button" onClick={startQuiz}>
              Mulai Permainan →
            </button>
          </section>
        )}

        {page === "quiz" && quizList.length > 0 && (
          <section className="content-card quiz-card">
            <span className="category-tag">
              {quizList[quizIndex].category}
            </span>

            <p className="quiz-progress">
              Soal {quizIndex + 1} dari {quizList.length}
            </p>

            <div className="progress-track">
              <div
                className="progress-value"
                style={{
                  width: `${
                    ((quizIndex + 1) / quizList.length) * 100
                  }%`,
                }}
              />
            </div>

            <h2>{quizList[quizIndex].question}</h2>

            <div className="quiz-options">
              {quizList[quizIndex].options.map((option) => (
                <button
                  key={option}
                  className={
                    selected === option
                      ? "quiz-option selected"
                      : "quiz-option"
                  }
                  onClick={() => setSelected(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            <button className="primary-button" onClick={nextQuestion}>
              {quizIndex + 1 === quizList.length
                ? "Selesaikan Kuis"
                : "Soal Berikutnya →"}
            </button>
          </section>
        )}

        {/* KELAS DAN SISWA */}
        {page === "accounts" && isTeacher && (
          <section className="content-card">
            <h2>Kelas & Siswa</h2>
            <p>Informasi akun guru dan siswa yang terdaftar.</p>

            <div className="account-summary">
              <div>
                <span>Total Akun</span>
                <h2>{accounts.length}</h2>
              </div>
              <div>
                <span>Total Siswa</span>
                <h2>
                  {accounts.filter((item) => item.role === "siswa").length}
                </h2>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Peran</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {accounts.map((account) => (
                    <tr key={account.email}>
                      <td>{account.name}</td>
                      <td>{account.email}</td>
                      <td>{account.role}</td>
                      <td>
                        {account.role !== "guru" && (
                          <button
                            className="delete-button"
                            onClick={() => deleteAccount(account.email)}
                          >
                            Hapus
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* LAPORAN */}
        {page === "leaderboard" && (
          <section className="content-card">
            <h2>Laporan Hasil Kuis</h2>
            <p>Peringkat siswa berdasarkan nilai kuis.</p>

            <div className="account-summary">
              <div>
                <span>Total Hasil Kuis</span>
                <h2>{scores.length}</h2>
              </div>
              <div>
                <span>Rata-rata Nilai</span>
                <h2>
                  {scores.length
                    ? Math.round(
                        scores.reduce((sum, item) => sum + item.score, 0) /
                          scores.length
                      )
                    : 0}
                </h2>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Peringkat</th>
                    <th>Nama Siswa</th>
                    <th>Nilai</th>
                  </tr>
                </thead>

                <tbody>
                  {[...scores]
                    .sort((a, b) => b.score - a.score)
                    .map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.name}</td>
                        <td>{item.score}</td>
                      </tr>
                    ))}
                </tbody>
              </table>

              {scores.length === 0 && (
                <p>Belum ada hasil kuis yang tersimpan.</p>
              )}
            </div>
          </section>
        )}

        {/* PENGATURAN */}
        {page === "settings" && isTeacher && (
          <section className="content-card">
            <h2>Pengaturan Akun</h2>
            <p>Ubah informasi akun guru kamu.</p>

            <form className="question-form" onSubmit={saveSettings}>
              <label>
                Nama Pengguna
                <input
                  value={settingsName}
                  onChange={(e) => setSettingsName(e.target.value)}
                  placeholder="Masukkan nama"
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  value={settingsEmail}
                  onChange={(e) => setSettingsEmail(e.target.value)}
                  placeholder="Masukkan email"
                />
              </label>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  Simpan Pengaturan
                </button>
              </div>
            </form>
          </section>
        )}

        {/* HASIL KUIS */}
        {page === "result" && (
          <section className="content-card result-card">
            <div className="result-emoji">🎉</div>
            <h1>Kuis Selesai!</h1>
            <p>Terima kasih sudah mengerjakan kuis.</p>

            <h2>
              Nilai Kamu:{" "}
              {Math.round((correctCount / quizList.length) * 100)}
            </h2>

            <p>
              Jawaban benar: {correctCount} dari {quizList.length} soal.
            </p>

            <button
              className="primary-button"
              onClick={() => {
                setQuizList([]);
                setPage("home");
              }}
            >
              Kembali ke Beranda
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
