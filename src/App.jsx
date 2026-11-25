import { useEffect, useState } from "react";
import "./index.css";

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
  const [page, setPage] = useState("login");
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
    if (user) setPage("home");
  }, [user]);

  const isTeacher = user?.role === "guru";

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

      setCorrectCount(newCorrect);
      setPage("result");
    }
  }

  function changeOption(index, value) {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  }

  if (!user) {
    return (
      <main className="auth-page">
        <form
          className="auth-card"
          onSubmit={isRegister ? register : login}
        >
          <div className="brand-logo">🎓</div>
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

  const menu = [
    { id: "home", label: "Beranda", icon: "🏠" },
    { id: "accounts", label: "Akun", icon: "👥" },
    ...(isTeacher
      ? [
          { id: "addQuestion", label: "Tambah Soal", icon: "➕" },
          { id: "questions", label: "Daftar Soal", icon: "📝" },
        ]
      : []),
    { id: "leaderboard", label: "Leaderboard", icon: "🏆" },
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span>🎓</span>
          <h2>EduQuiz</h2>
        </div>

        <p className="menu-heading">MENU UTAMA</p>

        <nav>
          {menu.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "nav-item active" : "nav-item"}
              onClick={() => {
                resetQuestionForm();
                setPage(item.id);
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div>
              <strong>{user.name}</strong>
              <small>{isTeacher ? "Guru" : "Siswa"}</small>
            </div>
          </div>
          <button className="logout-button" onClick={logout}>
            ↪ Keluar
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>
              {menu.find((item) => item.id === page)?.label ||
                (page === "quiz" ? "Kerjakan Kuis" : "Hasil Kuis")}
            </h2>
            <p>Selamat datang di EduQuiz!</p>
          </div>
          <div className="topbar-user">
            <span>👤</span> {user.name}
          </div>
        </header>

        {page === "home" && (
          <section>
            <div className="welcome-banner">
              <div>
                <h1>Halo, {user.name}! 👋</h1>
                <p>
                  {isTeacher
                    ? "Kelola soal dan pantau perkembangan siswa."
                    : "Siap belajar dan menguji kemampuanmu hari ini?"}
                </p>
                {!isTeacher && (
                  <button className="light-button" onClick={startQuiz}>
                    Mulai Kuis →
                  </button>
                )}
              </div>
              <div className="banner-emoji">📚</div>
            </div>

            <h2 className="section-title">Ringkasan Dashboard</h2>

            <div className="stats-grid">
              <div className="stat-card">
                <span>📝</span>
                <p>Total Soal</p>
                <h2>{questions.length}</h2>
              </div>
              <div className="stat-card">
                <span>👥</span>
                <p>Total Akun</p>
                <h2>{accounts.length}</h2>
              </div>
              <div className="stat-card">
                <span>🏆</span>
                <p>Total Hasil Kuis</p>
                <h2>{scores.length}</h2>
              </div>
              <div className="stat-card">
                <span>⭐</span>
                <p>Peran Kamu</p>
                <h2>{isTeacher ? "Guru" : "Siswa"}</h2>
              </div>
            </div>

            <div className="content-card">
              <h3>Selamat Datang di EduQuiz</h3>
              <p>
                EduQuiz adalah platform pembelajaran online untuk
                mengerjakan soal, mengelola pertanyaan, dan melihat
                peringkat hasil kuis.
              </p>
            </div>
          </section>
        )}

        {page === "accounts" && (
          <section className="content-card">
            <h2>Daftar Akun</h2>
            <p>Informasi akun yang terdaftar di EduQuiz.</p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Peran</th>
                    {isTeacher && <th>Aksi</th>}
                  </tr>
                </thead>
                <tbody>
                  {accounts.map((account) => (
                    <tr key={account.email}>
                      <td>{account.name}</td>
                      <td>{account.email}</td>
                      <td>{account.role}</td>
                      {isTeacher && (
                        <td>
                          {account.role !== "guru" && (
                            <button
                              className="delete-button"
                              onClick={() =>
                                setAccounts(
                                  accounts.filter(
                                    (item) => item.email !== account.email
                                  )
                                )
                              }
                            >
                              Hapus
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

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
                    onChange={(e) => changeOption(index, e.target.value)}
                    placeholder={`Masukkan pilihan ${String.fromCharCode(65 + index)}`}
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

        {page === "questions" && isTeacher && (
          <section className="content-card">
            <div className="section-heading">
              <div>
                <h2>Daftar Soal</h2>
                <p>Kelola semua soal yang tersedia.</p>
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

            {questions.length === 0 ? (
              <p>Belum ada soal. Silakan tambahkan soal baru.</p>
            ) : (
              <div className="question-list">
                {questions.map((item, index) => (
                  <article className="question-item" key={item.id}>
                    <div>
                      <span className="category-tag">{item.category}</span>
                      <h3>{index + 1}. {item.question}</h3>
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

        {page === "leaderboard" && (
          <section className="content-card">
            <h2>🏆 Leaderboard</h2>
            <p>Peringkat siswa berdasarkan nilai kuis.</p>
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
                <p>Belum ada hasil kuis. Ayo mulai mengerjakan kuis!</p>
              )}
            </div>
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
                : "Soal Berikutnya"}
            </button>
          </section>
        )}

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
              onClick={() => setPage("home")}
            >
              Kembali ke Beranda
            </button>
          </section>
        )}
      </main>
    </div>
  );
}