import express from "express";
import pool from "../config/db.js";
import { authGuru } from "../middleware/authGuru.js";

const router = express.Router();

// Ambil paket kuis HANYA milik guru yang sedang login
router.get("/", authGuru, async (req, res, next) => {
  const guruId = req.user.id;
  try {
    const [rows] = await pool.query(
      "SELECT * FROM kuis WHERE guru_id = ? ORDER BY id DESC",
      [guruId]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Buat paket kuis baru
router.post("/", authGuru, async (req, res, next) => {
  const guruId = req.user.id;
  const { judul, mapel, bab, kelas_sasaran, status = "siap" } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO kuis (guru_id, judul, mapel, bab, kelas_sasaran, status) VALUES (?, ?, ?, ?, ?, ?)",
      [guruId, judul, mapel, bab, kelas_sasaran, status]
    );
    res.status(201).json({ id: result.insertId, message: "Kuis berhasil dibuat" });
  } catch (err) {
    next(err);
  }
});

export default router;