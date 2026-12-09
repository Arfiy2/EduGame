import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Ambil semua paket kuis
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM kuis ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Buat paket kuis baru
router.post("/", async (req, res, next) => {
  const { guru_id = 1, judul, mapel, bab, kelas_sasaran, status = "siap" } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO kuis (guru_id, judul, mapel, bab, kelas_sasaran, status) VALUES (?, ?, ?, ?, ?, ?)",
      [guru_id, judul, mapel, bab, kelas_sasaran, status]
    );
    res.status(201).json({ id: result.insertId, message: "Kuis berhasil dibuat" });
  } catch (err) {
    next(err);
  }
});

export default router;