export default function QuizPage({
  page,
  quizList,
  quizIndex,
  selected,
  setSelected,
  nextQuestion,
  correctCount,
  setPage,
}) {
  if (page === "result") {
    return (
      <section className="content-card result-card">
        <div className="result-emoji">🎉</div>
        <h1>Sesi Game Selesai!</h1>
        <p>Kerja bagus! Berikut adalah hasil pengerjaan kuis kamu.</p>
        <div className="final-score-box">
          <span>Skor Akhir</span>
          <h2>{Math.round((correctCount / quizList.length) * 100)}</h2>
        </div>
        <p>
          Jawaban benar: <strong>{correctCount}</strong> dari <strong>{quizList.length}</strong> soal.
        </p>
        <button className="primary-button" onClick={() => setPage("home")}>
          Kembali ke Beranda
        </button>
      </section>
    );
  }

  if (quizList.length === 0) return null;

  const currentQuestion = quizList[quizIndex];

  return (
    <section className="content-card quiz-card">
      <div className="quiz-top">
        <span className="category-tag">{currentQuestion.category}</span>
        <span className="quiz-progress">
          Soal {quizIndex + 1} / {quizList.length}
        </span>
      </div>

      <h2>{currentQuestion.question}</h2>

      <div className="quiz-options">
        {currentQuestion.options.map((option, idx) => (
          <button
            key={option}
            className={selected === option ? "quiz-option selected" : "quiz-option"}
            onClick={() => setSelected(option)}
          >
            <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
            <span>{option}</span>
          </button>
        ))}
      </div>

      <button className="primary-button" onClick={nextQuestion}>
        {quizIndex + 1 === quizList.length ? "Selesaikan Sesi" : "Soal Berikutnya →"}
      </button>
    </section>
  );
}