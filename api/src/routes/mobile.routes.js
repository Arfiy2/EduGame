import express from "express";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

const router = express.Router();

// Siswa gabung sesi via kode_room 6 digit
router.post("/join", async (req, res, next) => {
  const { kode_room, nis } = req.body;
  try {
    const [sesiRows] = await pool.query("SELECT * FROM sesi WHERE kode_room = ?", [kode_room]);
    if (sesiRows.length === 0) return res.status(404).json({ message: "Kode room tidak ditemukan" });

    const [siswaRows] = await pool.query("SELECT * FROM siswa WHERE nis = ?", [nis]);
    if (siswaRows.length === 0) return res.status(404).json({ message: "NIS siswa tidak terdaftar" });

    const siswa = siswaRows[0];
    const token = jwt.sign(
      { id: siswa.id, nama: siswa.nama, role: "siswa" },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );

    res.json({ token, sesi: sesiRows[0], siswa });
  } catch (err) {
    next(err);
  }
});

// Simpan jawaban siswa dari HP
router.post("/jawab", async (req, res, next) => {
  const { siswa_id, soal_id, opsi_id, sesi_id, benar, waktu_ms = 0 } = req.body;
  try {
    await pool.query(
      "INSERT INTO jawaban (siswa_id, soal_id, opsi_id, sesi_id, benar, waktu_ms) VALUES (?, ?, ?, ?, ?, ?)",
      [siswa_id, soal_id, opsi_id, sesi_id, benar, waktu_ms]
    );
    res.status(201).json({ message: "Jawaban tercatat" });
  } catch (err) {
    next(err);
  }
});

export default router;