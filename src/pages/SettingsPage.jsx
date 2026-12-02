import { useState } from "react";

export default function SettingsPage({
  user,
  setUser,
  accounts,
  setAccounts,
  isTeacher,
  resetAllData,
}) {
  const [newName, setNewName] = useState(user.name);
  const [newPassword, setNewPassword] = useState(user.password);
  const [savedMessage, setSavedMessage] = useState("");

  function handleSaveProfile(e) {
    e.preventDefault();
    if (!newName.trim() || !newPassword.trim()) {
      alert("Nama dan password tidak boleh kosong!");
      return;
    }

    const updatedUser = { ...user, name: newName, password: newPassword };
    setUser(updatedUser);
    setAccounts(
      accounts.map((acc) => (acc.email === user.email ? updatedUser : acc))
    );

    setSavedMessage("Perubahan profil berhasil disimpan!");
    setTimeout(() => setSavedMessage(""), 3000);
  }

  return (
    <section className="settings-container">
      {/* Kartu Pengaturan Akun */}
      <div className="content-card">
        <h2>Pengaturan Akun</h2>
        <p>Perbarui informasi profil dan keamanan akun Anda.</p>

        <form className="question-form" onSubmit={handleSaveProfile} style={{ marginTop: "16px" }}>
          <label>
            Nama Lengkap
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Masukkan nama baru"
            />
          </label>

          <label>
            Email (Tidak dapat diubah)
            <input value={user.email} disabled style={{ background: "#f1f5f9" }} />
          </label>

          <label>
            Password Baru
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Masukkan password baru"
            />
          </label>

          {savedMessage && <p className="success-text">✓ {savedMessage}</p>}

          <div className="form-actions">
            <button className="primary-button" type="submit">
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>

      {/* Kartu Reset Data (Khusus Guru) */}
      {isTeacher && (
        <div className="content-card danger-zone">
          <h3>Pengaturan Data Aplikasi</h3>
          <p>
            Kembalikan bank soal ke soal bawaan awal dan hapus seluruh riwayat nilai kuis.
          </p>
          <button
            className="delete-button"
            style={{ marginTop: "12px", padding: "10px 16px" }}
            onClick={resetAllData}
          >
            Reset Semua Data ke Awal
          </button>
        </div>
      )}
    </section>
  );
}