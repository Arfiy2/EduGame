export default function QuestionFormPage({
  editingId,
  category,
  setCategory,
  questionText,
  setQuestionText,
  options,
  changeOption,
  answer,
  setAnswer,
  saveQuestion,
  resetQuestionForm,
  setPage,
}) {
  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h2>{editingId ? "Edit Soal" : "Tambah Soal Baru"}</h2>
          <p>Lengkapi pertanyaan, pilihan jawaban, dan kunci jawaban.</p>
        </div>
        <button className="secondary-button" onClick={() => setPage("questions")}>
          ← Kembali
        </button>
      </div>

      <form className="question-form" onSubmit={saveQuestion}>
        <label>
          Kategori Mata Pelajaran
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Matematika</option>
            <option>Bahasa Indonesia</option>
            <option>Informatika</option>
            <option>Pengetahuan Umum</option>
          </select>
        </label>

        <label>
          Pertanyaan
          <textarea
            rows="3"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Tuliskan pertanyaan di sini..."
          />
        </label>

        <div className="options-grid">
          {options.map((option, index) => (
            <label key={index}>
              Pilihan {String.fromCharCode(65 + index)}
              <input
                value={option}
                onChange={(e) => changeOption(index, e.target.value)}
                placeholder={`Jawaban ${String.fromCharCode(65 + index)}`}
              />
            </label>
          ))}
        </div>

        <label>
          Jawaban Benar
          <select value={answer} onChange={(e) => setAnswer(e.target.value)}>
            <option value="">-- Pilih kunci jawaban --</option>
            {options.filter(Boolean).map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <div className="form-actions">
          <button className="primary-button" type="submit">
            {editingId ? "Simpan Perubahan" : "Simpan ke Bank Soal"}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={resetQuestionForm}
          >
            Reset Form
          </button>
        </div>
      </form>
    </section>
  );
}