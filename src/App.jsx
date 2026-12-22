import { useEffect, useState } from "react";
import "./index.css";
import {
  initialQuestions,
  initialSessions,
  demoTeacher,
  readStorage,
} from "./data/initialData";
import Sidebar from "./components/Sidebar";
import RightPanel from "./components/RightPanel";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import QuestionBankPage from "./pages/QuestionBankPage";
import QuestionFormPage from "./pages/QuestionFormPage";
import AccountsPage from "./pages/AccountsPage";
import ReportPage from "./pages/ReportPage";
import SettingsPage from "./pages/SettingsPage";
import SessionsPage from "./pages/SessionsPage";
import QuizPage from "./pages/QuizPage";

const API_URL = "http://localhost:5000/api";

export default function App() {
  const [accounts, setAccounts] = useState(() =>
    readStorage("edu_accounts", [demoTeacher])
  );
  const [questions, setQuestions] = useState(() =>
    readStorage("edu_questions", initialQuestions)
  );
  const [sessions, setSessions] = useState(() =>
    readStorage("edu_sessions", initialSessions || [])
  );
  const [scores, setScores] = useState(() => readStorage("edu_scores", []));
  const [user, setUser] = useState(() => readStorage("edu_user", null));
  const [page, setPage] = useState("home");

  // State Auth
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  // State Form Soal
  const [editingId, setEditingId] = useState(null);
  const [category, setCategory] = useState("Matematika");
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  // State Kuis
  const [quizList, setQuizList] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [correctCount, setCorrectCount] = useState(0);

  // Ambil data soal dari MySQL via Express memakai token JWT setiap kali user login/berubah
  useEffect(() => {
    if (!user) return;
    const token = localStorage.getItem("dolan_token");
    if (!token) return;

    fetch(`${API_URL}/soal`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // Izinkan array kosong [] agar akun guru baru mulai dari bersih
          setQuestions(data);
        }
      })
      .catch(() => {
        console.warn("Server Express belum aktif, menggunakan data soal lokal.");
      });
  }, [user]);

  useEffect(() => {
    localStorage.setItem("edu_accounts", JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem("edu_questions", JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem("edu_sessions", JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem("edu_scores", JSON.stringify(scores));
  }, [scores]);

  useEffect(() => {
    localStorage.setItem("edu_user", JSON.stringify(user));
    if (user && page === "login") setPage("home");
  }, [user, page]);

  const isTeacher = user?.role === "guru";

  // Login terhubung ke Express + MySQL (dengan fallback lokal jika server mati)
  async function login(e) {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, password: cleanPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        return alert(data.message || "Email atau password salah!");
      }

      localStorage.setItem("dolan_token", data.token);
      setQuestions([]);
      setSessions([]);
      setScores([]);
      setUser(data.user);
      setPage("home");
    } catch {
      // Fallback jika backend belum dijalankan
      const found = accounts.find(
        (acc) =>
          acc.email.trim().toLowerCase() === cleanEmail &&
          acc.password === cleanPassword
      );
      if (!found) return alert("Email atau password salah!");
      setUser(found);
      setPage("home");
    }
  }

  // Register guru baru terhubung ke Express + MySQL
  async function register(e) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanName || !cleanEmail || !cleanPassword) {
      return alert("Lengkapi semua data!");
    }

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          nama: cleanName,
          email: cleanEmail,
          password: cleanPassword,
          role: "guru",
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        return alert(data.message || "Gagal mendaftar akun!");
      }

      if (data.token) {
        localStorage.setItem("dolan_token", data.token);
      }

      // Kosongkan state agar akun guru baru mulai dari bersih
      setQuestions([]);
      setSessions([]);
      setScores([]);
      setUser(data.user || { name: cleanName, email: cleanEmail, role: "guru" });
      setPage("home");
    } catch {
      // Fallback lokal jika server Express mati
      if (accounts.some((acc) => acc.email.trim().toLowerCase() === cleanEmail)) {
        return alert("Email sudah terdaftar!");
      }
      const newAccount = {
        name: cleanName,
        email: cleanEmail,
        password: cleanPassword,
        role: "guru",
      };
      const updatedAccounts = [...accounts, newAccount];
      setAccounts(updatedAccounts);
      localStorage.setItem("edu_accounts", JSON.stringify(updatedAccounts));
      setQuestions([]);
      setSessions([]);
      setScores([]);
      setUser(newAccount);
      setPage("home");
    }
  }

  // Logout & bersihkan data state akun sebelumnya
  function logout() {
    localStorage.removeItem("dolan_token");
    setUser(null);
    setQuestions([]);
    setSessions([]);
    setScores([]);
    setPage("login");
    setEmail("");
    setPassword("");
  }

  function resetAllData() {
    if (
      window.confirm(
        "Yakin ingin mereset semua soal ke awal dan menghapus riwayat nilai?"
      )
    ) {
      setQuestions(initialQuestions);
      setSessions(initialSessions || []);
      setScores([]);
      alert("Data berhasil direset!");
    }
  }

  function resetQuestionForm() {
    setEditingId(null);
    setCategory("Matematika");
    setQuestionText("");
    setOptions(["", "", "", ""]);
    setAnswer("");
  }

  // Simpan soal baru langsung ke MySQL via Express
  async function saveQuestion(e) {
    e.preventDefault();
    if (!questionText.trim() || options.some((opt) => !opt.trim()) || !answer) {
      return alert("Lengkapi soal, pilihan jawaban, dan kunci jawaban!");
    }

    if (editingId) {
      const questionData = {
        id: editingId,
        category,
        question: questionText,
        options,
        answer,
      };
      setQuestions(
        questions.map((item) => (item.id === editingId ? questionData : item))
      );
      alert("Soal berhasil diperbarui!");
      resetQuestionForm();
      setPage("questions");
      return;
    }

    const token = localStorage.getItem("dolan_token");
    const headers = {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    try {
      const res = await fetch(`${API_URL}/soal`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          kuis_id: 1,
          category,
          question: questionText,
          options,
          answer,
        }),
      });

      if (!res.ok) throw new Error("Gagal menyimpan ke database");

      // Ambil ulang daftar soal terbaru milik guru ini dari MySQL
      const updatedRes = await fetch(`${API_URL}/soal`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const updatedSoal = await updatedRes.json();
      if (Array.isArray(updatedSoal)) {
        setQuestions(updatedSoal);
      }
      alert("Soal berhasil disimpan ke database MySQL!");
    } catch {
      // Fallback simpan lokal jika server Express mati
      const questionData = {
        id: Date.now(),
        category,
        question: questionText,
        options,
        answer,
      };
      setQuestions([...questions, questionData]);
      alert("Soal disimpan secara lokal (server Express belum aktif).");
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

  // Hapus soal dari MySQL via Express
  async function deleteQuestion(id) {
    if (!window.confirm("Yakin ingin menghapus soal ini?")) return;

    const token = localStorage.getItem("dolan_token");
    try {
      await fetch(`${API_URL}/soal/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
    } catch {
      console.warn("Menghapus dari state lokal.");
    }
    setQuestions(questions.filter((item) => item.id !== id));
  }

  function startQuiz(limitCount) {
    if (questions.length === 0) return alert("Belum ada soal yang tersedia.");
    const list =
      limitCount && Number(limitCount) > 0
        ? questions.slice(0, Number(limitCount))
        : [...questions];
    setQuizList(list);
    setQuizIndex(0);
    setSelected("");
    setCorrectCount(0);
    setPage("playingQuiz");
  }

  function nextQuestion() {
    if (!selected) return alert("Pilih jawaban terlebih dahulu!");
    const current = quizList[quizIndex];
    const newCorrect = correctCount + (selected === current.answer ? 1 : 0);
    setCorrectCount(newCorrect);

    if (quizIndex + 1 < quizList.length) {
      setQuizIndex(quizIndex + 1);
      setSelected("");
    } else {
      const finalScore = Math.round((newCorrect / quizList.length) * 100);
      setScores([
        ...scores,
        { id: Date.now(), name: user.name, email: user.email, score: finalScore },
      ]);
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
      <AuthPage
        isRegister={isRegister}
        setIsRegister={setIsRegister}
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        login={login}
        register={register}
      />
    );
  }

  const menu = [
    { id: "home", label: "Beranda", icon: "⌂" },
    ...(isTeacher ? [{ id: "questions", label: "Bank soal", icon: "☰" }] : []),
    { id: "quiz", label: "Sesi game", icon: "🎮" },
    { id: "accounts", label: "Kelas & siswa", icon: "👥" },
    { id: "report", label: "Laporan", icon: "📊" },
    { id: "settings", label: "Pengaturan", icon: "⚙" },
  ];

  const activeNavPage =
    page === "playingQuiz" || page === "result" ? "quiz" : page;

  return (
    <div
      className={page === "home" ? "app-layout three-col" : "app-layout two-col"}
    >
      <Sidebar
        menu={menu}
        page={activeNavPage}
        setPage={setPage}
        user={user}
        isTeacher={isTeacher}
        logout={logout}
        resetQuestionForm={resetQuestionForm}
        startQuiz={startQuiz}
      />

      <main className="main-content">
        {page === "home" && (
          <HomePage
            user={user}
            isTeacher={isTeacher}
            questions={questions}
            accounts={accounts}
            scores={scores}
            startQuiz={startQuiz}
            setPage={setPage}
          />
        )}

        {page === "questions" && isTeacher && (
          <QuestionBankPage
            questions={questions}
            resetQuestionForm={resetQuestionForm}
            setPage={setPage}
            editQuestion={editQuestion}
            deleteQuestion={deleteQuestion}
          />
        )}

        {page === "addQuestion" && isTeacher && (
          <QuestionFormPage
            editingId={editingId}
            category={category}
            setCategory={setCategory}
            questionText={questionText}
            setQuestionText={setQuestionText}
            options={options}
            changeOption={changeOption}
            answer={answer}
            setAnswer={setAnswer}
            saveQuestion={saveQuestion}
            resetQuestionForm={resetQuestionForm}
            setPage={setPage}
          />
        )}

        {page === "accounts" && (
          <AccountsPage
            accounts={accounts}
            setAccounts={setAccounts}
            isTeacher={isTeacher}
          />
        )}

        {page === "report" && (
          <ReportPage
            scores={scores}
            questions={questions}
            accounts={accounts}
            setPage={setPage}
          />
        )}

        {page === "settings" && (
          <SettingsPage
            user={user}
            setUser={setUser}
            accounts={accounts}
            setAccounts={setAccounts}
            isTeacher={isTeacher}
            resetAllData={resetAllData}
          />
        )}

        {page === "quiz" && (
          <SessionsPage
            sessions={sessions}
            setSessions={setSessions}
            startQuiz={startQuiz}
            setPage={setPage}
          />
        )}

        {(page === "playingQuiz" || page === "result") && (
          <QuizPage
            page={page}
            quizList={quizList}
            quizIndex={quizIndex}
            selected={selected}
            setSelected={setSelected}
            nextQuestion={nextQuestion}
            correctCount={correctCount}
            setPage={setPage}
          />
        )}
      </main>

      {page === "home" && (
        <RightPanel
          totalQuestions={questions.length}
          totalScores={scores.length}
          totalAccounts={accounts.length}
        />
      )}
    </div>
  );
}