USE dolan_db;

-- Akun Guru Demo
INSERT INTO guru (nama, email, password_hash, mapel, sekolah)
VALUES ('Guru EduQuiz', 'guru@edugame.com', 'guru12345', 'Matematika', 'SMA Negeri 1');

-- Kelas Demo
INSERT INTO kelas (guru_id, nama, tahun_ajaran, kode_gabung)
VALUES (1, 'XI IPA 2', '2026/2027', 'KLS-7Q2');

-- Siswa Demo
INSERT INTO siswa (kelas_id, nama, nis, tim_default) VALUES
(1, 'Rara Anggraini', '20261040', 'A'),
(1, 'Dimas Saputra', '20261041', 'B'),
(1, 'Salsabila Putri', '20261042', 'C'),
(1, 'Fajar Ramadhan', '20261043', 'D');

-- Paket Kuis Utama
INSERT INTO kuis (guru_id, judul, mapel, bab, kelas_sasaran, status)
VALUES (1, 'Pemanasan Bab 3', 'Matematika', 'Bab 3', 'XI IPA 2', 'siap');

-- 4 Soal Bawaan
INSERT INTO soal (kuis_id, tipe, teks, bloom, kesulitan, durasi_detik, pembahasan) VALUES
(1, 'pg', 'Berapakah hasil dari 5 + 7?', 'C1', 'mudah', 30, '5 ditambah 7 sama dengan 12.'),
(1, 'pg', 'Apa antonim dari kata tinggi?', 'C1', 'mudah', 30, 'Lawan kata dari tinggi adalah rendah.'),
(1, 'pg', 'Apa kepanjangan dari CPU?', 'C2', 'sedang', 30, 'CPU adalah singkatan dari Central Processing Unit.'),
(1, 'pg', 'Apa ibu kota Indonesia?', 'C1', 'mudah', 30, 'Ibu kota negara Indonesia adalah Jakarta.');

-- Opsi Jawaban untuk ke-4 Soal
INSERT INTO opsi (soal_id, huruf, teks, is_kunci) VALUES
(1, 'A', '10', FALSE),
(1, 'B', '11', FALSE),
(1, 'C', '12', TRUE),
(1, 'D', '13', FALSE),

(2, 'A', 'Besar', FALSE),
(2, 'B', 'Rendah', TRUE),
(2, 'C', 'Panjang', FALSE),
(2, 'D', 'Luas', FALSE),

(3, 'A', 'Central Processing Unit', TRUE),
(3, 'B', 'Computer Personal Unit', FALSE),
(3, 'C', 'Central Program Utility', FALSE),
(3, 'D', 'Control Processing User', FALSE),

(4, 'A', 'Bandung', FALSE),
(4, 'B', 'Surabaya', FALSE),
(4, 'C', 'Jakarta', TRUE),
(4, 'D', 'Medan', FALSE);

-- Contoh Sesi Game
INSERT INTO sesi (guru_id, kuis_id, kelas_id, nama, template, mode, kode_room, status)
VALUES (1, 1, 1, 'Pemanasan Bab 3', 'speed_clash', 'arena', 'DLN842', 'berlangsung');