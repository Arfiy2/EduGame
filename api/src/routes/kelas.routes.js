import express from "express";
import pool from "../config/db.js";
import { authGuru } from "../middleware/authGuru.js";

const router = express.Router();

// Ambil kelas HANYA milik guru yang sedang login
router.get("/", authGuru, async (req, res, next) => {
  const guruId = req.user.id;
  try {
    const [kelas] = await pool.query(
      "SELECT * FROM kelas WHERE guru_id = ? ORDER BY id DESC",
      [guruId]
    );

    if (kelas.length === 0) return res.json([]);

    const kelasIds = kelas.map((k) => k.id);
    const [siswa] = await pool.query(
      "SELECT * FROM siswa WHERE kelas_id IN (?) ORDER BY nama ASC",
      [kelasIds]
    );

    const data = kelas.map((k) => ({
      ...k,
      siswa: siswa.filter((s) => s.kelas_id === k.id),
    }));
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// Tambah kelas baru untuk guru yang sedang login
router.post("/", authGuru, async (req, res, next) => {
  const guruId = req.user.id;
  const { nama, tahun_ajaran = "2026/2027", kode_gabung } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO kelas (guru_id, nama, tahun_ajaran, kode_gabung) VALUES (?, ?, ?, ?)",
      [guruId, nama, tahun_ajaran, kode_gabung]
    );
    res.status(201).json({ id: result.insertId, message: "Kelas berhasil dibuat" });
  } catch (err) {
    next(err);
  }
});

export default router;