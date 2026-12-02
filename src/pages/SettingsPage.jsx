import { useState } from "react";

export default function SettingsPage({
  user,
  setUser,
  accounts,
  setAccounts,
  isTeacher,
  resetAllData,
}) {
  // State Kartu 1: Profil Guru
  const [newName, setNewName] = useState(user.name || "");
  const [mapel, setMapel] = useState(user.mapel || "Matematika");
  const [sekolah, setSekolah] = useState(user.sekolah || "SMA Negeri 1");
  const [savedMessage, setSavedMessage] = useState("");

  // State Kartu 2: Smartboard Terhubung
  const [smartboards, setSmartboards] = useState([
    {
      id: 1,
      name: "Smartboard ruang XI IPA 2",
      status: "Aktif sekarang · terhubung 07.31",
    },
    {
      id: 2,
      name: "Smartboard laboratorium",
      status: "Terakhir dipakai Jumat 28 Nov",
    },
  ]);

  // State Kartu 3: Preferensi Game
  const [durasiSoal, setDurasiSoal] = useState("30 detik");
  const [modeDefault, setModeDefault] = useState("Latihan (semua main sampai akhir)");
  const [tampilkanPembahasan, setTampilkanPembahasan] = useState(true);
  const [efekSuara, setEfekSuara] = useState(true);
  const [acakOpsi, setAcakOpsi] = useState(true);

  // State Kartu 4: Keamanan dan Notifikasi
  const [keluarOtomatis, setKeluarOtomatis] = useState("30 menit tidak aktif");
  const [pengingatSesi, setPengingatSesi] = useState(true);
  const [ringkasanMingguan, setRingkasanMingguan] = useState(false);

  // Mengambil 2 huruf inisial nama (contoh: "RZ")
  const initials = newName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "GR";

  function handleSaveProfile(e) {
    e.preventDefault();
    if (!newName.trim()) {
      alert("Nama lengkap tidak boleh kosong!");
      return;
    }

    const updatedUser = { ...user, name: newName, mapel, sekolah };
    setUser(updatedUser);
    setAccounts(
      accounts.map((acc) => (acc.email === user.email ? updatedUser : acc))
    );

    setSavedMessage("Profil berhasil disimpan!");
    setTimeout(() => setSavedMessage(""), 3000);
  }

  function handleAddSmartboard() {
    const namaRuang = prompt("Masukkan nama Smartboard baru (contoh: Ruang X IPA 1):");
    if (namaRuang && namaRuang.trim()) {
      setSmartboards([
        ...smartboards,
        {
          id: Date.now(),
          name: `Smartboard ${namaRuang.trim()}`,
          status: "Baru saja terhubung",
        },
      ]);
    }
  }

  function handleDisconnectSmartboard(id) {
    if (window.confirm("Putuskan sambungan smartboard ini?")) {
      setSmartboards(smartboards.filter((item) => item.id !== id));
    }
  }

  function handleChangePassword() {
    const passBaru = prompt("Masukkan kata sandi baru:");
    if (passBaru && passBaru.trim().length >= 5) {
      const updatedUser = { ...user, password: passBaru.trim() };
      setUser(updatedUser);
      setAccounts(
        accounts.map((acc) => (acc.email === user.email ? updatedUser : acc))
      );
      alert("Kata sandi berhasil diperbarui!");
    } else if (passBaru !== null) {
      alert("Kata sandi minimal 5 karakter.");
    }
  }

  return (
    <section className="settings-wrapper">
      <h1 className="page-main-title">Pengaturan</h1>

      {/* KARTU 1: Profil Guru */}
      <div className="dolan-settings-card">
        <h3>{isTeacher ? "Profil guru" : "Profil siswa"}</h3>

        <div className="profile-avatar-row">
          <div className="teal-avatar-box">{initials}</div>
          <button
            type="button"
            className="outline-small-btn"
            onClick={() => alert("Fitur unggah foto profil siap dihubungkan ke server.")}
          >
            Ganti foto
          </button>
        </div>

        <form onSubmit={handleSaveProfile}>
          <div className="settings-grid-2">
            <label>
              Nama lengkap
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Nama Guru"
              />
            </label>

            <label>
              Email
              <input
                value={user.email}
                disabled
                className="readonly-input"
              />
            </label>

            <label>
              Mapel utama
              <select value={mapel} onChange={(e) => setMapel(e.target.value)}>
                <option>Matematika</option>
                <option>Bahasa Indonesia</option>
                <option>Informatika</option>
                <option>Fisika</option>
                <option>Biologi</option>
                <option>Pengetahuan Umum</option>
              </select>
            </label>

            <label>
              Sekolah
              <input
                value={sekolah}
                onChange={(e) => setSekolah(e.target.value)}
                placeholder="SMA [Nama Sekolah]"
              />
            </label>
          </div>

          <div className="card-footer-right">
            {savedMessage && <span className="success-text">✓ {savedMessage}</span>}
            <button type="submit" className="primary-button">
              Simpan profil
            </button>
          </div>
        </form>
      </div>

      {/* KARTU 2: Smartboard Terhubung */}
      <div className="dolan-settings-card">
        <div className="card-header-flex">
          <h3>Smartboard terhubung</h3>
          <button
            type="button"
            className="teal-button"
            onClick={handleAddSmartboard}
          >
            Hubungkan smartboard
          </button>
        </div>

        <div className="smartboard-list">
          {smartboards.length === 0 ? (
            <p className="empty-text">Tidak ada smartboard yang terhubung.</p>
          ) : (
            smartboards.map((sb) => (
              <div className="smartboard-item" key={sb.id}>
                <div className="sb-left">
                  <div className="sb-icon-box">🖥</div>
                  <div>
                    <strong>{sb.name}</strong>
                    <small>{sb.status}</small>
                  </div>
                </div>
                <button
                  type="button"
                  className="disconnect-btn"
                  onClick={() => handleDisconnectSmartboard(sb.id)}
                >
                  Putuskan
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* KARTU 3: Preferensi Game */}
      <div className="dolan-settings-card">
        <h3>Preferensi game</h3>

        <div className="settings-grid-2" style={{ marginBottom: "18px" }}>
          <label>
            Durasi default per soal
            <select
              value={durasiSoal}
              onChange={(e) => setDurasiSoal(e.target.value)}
            >
              <option>15 detik</option>
              <option>30 detik</option>
              <option>45 detik</option>
              <option>60 detik</option>
            </select>
          </label>

          <label>
            Mode default
            <select
              value={modeDefault}
              onChange={(e) => setModeDefault(e.target.value)}
            >
              <option>Latihan (semua main sampai akhir)</option>
              <option>Speed Clash (adu cepat)</option>
              <option>Territory Grid (rebut petak)</option>
            </select>
          </label>
        </div>

        <div className="toggle-list">
          <div className="toggle-row">
            <div>
              <strong>Tampilkan pembahasan</strong>
              <small>Pembahasan muncul di HP siswa setelah jawaban dibuka</small>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={tampilkanPembahasan}
                onChange={(e) => setTampilkanPembahasan(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-row">
            <div>
              <strong>Efek suara di smartboard</strong>
              <small>Bunyi saat timer habis dan saat petak direbut</small>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={efekSuara}
                onChange={(e) => setEfekSuara(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-row">
            <div>
              <strong>Acak urutan opsi jawaban</strong>
              <small>Mengurangi siswa saling menyontek pilihan huruf</small>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={acakOpsi}
                onChange={(e) => setAcakOpsi(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* KARTU 4: Keamanan dan Notifikasi */}
      <div className="dolan-settings-card">
        <h3>Keamanan dan notifikasi</h3>

        <div className="security-top-row">
          <label style={{ flex: 1, maxWidth: "360px" }}>
            Keluar otomatis di smartboard
            <select
              value={keluarOtomatis}
              onChange={(e) => setKeluarOtomatis(e.target.value)}
            >
              <option>15 menit tidak aktif</option>
              <option>30 menit tidak aktif</option>
              <option>1 jam tidak aktif</option>
              <option>Jangan keluar otomatis</option>
            </select>
          </label>

          <button
            type="button"
            className="outline-small-btn"
            style={{ alignSelf: "flex-end", height: "40px" }}
            onClick={handleChangePassword}
          >
            Ganti kata sandi
          </button>
        </div>

        <div className="toggle-list" style={{ marginTop: "18px" }}>
          <div className="toggle-row">
            <div>
              <strong>Pengingat sebelum sesi terjadwal</strong>
              <small>Notifikasi 10 menit sebelum sesi dimulai</small>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={pengingatSesi}
                onChange={(e) => setPengingatSesi(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-row">
            <div>
              <strong>Ringkasan mingguan lewat email</strong>
              <small>Rekap capaian kelas setiap Senin pagi</small>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={ringkasanMingguan}
                onChange={(e) => setRingkasanMingguan(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Tombol Reset Data (Opsional untuk Guru) */}
        {isTeacher && (
          <div className="reset-footer">
            <small>Ingin mengembalikan soal & skor ke pengaturan awal?</small>
            <button
              type="button"
              className="disconnect-btn"
              onClick={resetAllData}
            >
              Reset Data Aplikasi
            </button>
          </div>
        )}
      </div>
    </section>
  );
}