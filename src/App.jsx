import { useEffect, useState } from "react";
import "./index.css";
import { initialQuestions, demoTeacher, readStorage } from "./data/initialData";
import Sidebar from "./components/Sidebar";
import RightPanel from "./components/RightPanel";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import QuestionBankPage from "./pages/QuestionBankPage";
import QuestionFormPage from "./pages/QuestionFormPage";
import AccountsPage from "./pages/AccountsPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import QuizPage from "./pages/QuizPage";

export default function App() {
  const [accounts, setAccounts] = useState(() =>
    readStorage("edu_accounts", [demoTeacher])
  );
  const [questions, setQuestions] = useState(() =>
    readStorage("edu_questions", initialQuestions)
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
      (acc) => acc.email === email && acc.password === password
    );
    if (!found) return alert("Email atau password salah!");
    setUser(found);
  }

  function register(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      return alert("Lengkapi semua data!");
    }
    if (accounts.some((acc) => acc.email === email)) {
      return alert("Email sudah terdaftar!");
    }
    const newAccount = { name, email, password, role: "siswa" };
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
    if (!questionText.trim() || options.some((opt) => !opt.trim()) || !answer) {
      return alert("Lengkapi soal, pilihan jawaban, dan kunci jawaban!");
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
        questions.map((item) => (item.id === editingId ? questionData : item))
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
    if (questions.length === 0) return alert("Belum ada soal yang tersedia.");
    setQuizList([...questions]);
    setQuizIndex(0);
    setSelected("");
    setCorrectCount(0);
    setPage("quiz");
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

  // Susunan menu seperti desain DOLAN
  const menu = [
    { id: "home", label: "Beranda", icon: "⌂" },
    ...(isTeacher ? [{ id: "questions", label: "Bank soal", icon: "☰" }] : []),
    { id: "quiz", label: "Sesi game", icon: "🎮" },
    { id: "accounts", label: "Kelas & siswa", icon: "👥" },
    { id: "leaderboard", label: "Laporan", icon: "📊" },
  ];

  return (
    <div className={page === "home" ? "app-layout three-col" : "app-layout two-col"}>
      {/* Sidebar Kiri */}
      <Sidebar
        menu={menu}
        page={page}
        setPage={setPage}
        user={user}
        isTeacher={isTeacher}
        logout={logout}
        resetQuestionForm={resetQuestionForm}
        startQuiz={startQuiz}
      />

      {/* Konten Utama Tengah */}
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

        {page === "leaderboard" && <LeaderboardPage scores={scores} />}

        {(page === "quiz" || page === "result") && (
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

      {/* Panel Informasi Kanan (Muncul di Beranda) */}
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