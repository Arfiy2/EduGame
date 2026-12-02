export default function QuestionBankPage({
  questions,
  resetQuestionForm,
  setPage,
  editQuestion,
  deleteQuestion,
}) {
  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h2>Bank Soal</h2>
          <p>Kumpulan soal yang siap digunakan dalam sesi game kelas.</p>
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
        <p className="empty-text">Belum ada soal. Silakan tambahkan soal baru.</p>
      ) : (
        <div className="question-list">
          {questions.map((item, index) => (
            <article className="question-item" key={item.id}>
              <div>
                <span className="category-tag">{item.category}</span>
                <h3>
                  {index + 1}. {item.question}
                </h3>
                <p>Kunci jawaban: <strong>{item.answer}</strong></p>
              </div>
              <div className="item-actions">
                <button className="edit-button" onClick={() => editQuestion(item)}>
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
  );
}