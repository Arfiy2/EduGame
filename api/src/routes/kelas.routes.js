import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Ambil semua kelas beserta daftar siswanya
router.get("/", async (req, res, next) => {
  try {
    const [kelas] = await pool.query("SELECT * FROM kelas ORDER BY id DESC");
    const [siswa] = await pool.query("SELECT * FROM siswa ORDER BY nama ASC");

    const data = kelas.map((k) => ({
      ...k,
      siswa: siswa.filter((s) => s.kelas_id === k.id),
    }));
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// Tambah kelas baru
router.post("/", async (req, res, next) => {
  const { guru_id = 1, nama, tahun_ajaran = "2026/2027", kode_gabung } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO kelas (guru_id, nama, tahun_ajaran, kode_gabung) VALUES (?, ?, ?, ?)",
      [guru_id, nama, tahun_ajaran, kode_gabung]
    );
    res.status(201).json({ id: result.insertId, message: "Kelas berhasil dibuat" });
  } catch (err) {
    next(err);
  }
});

export default router;