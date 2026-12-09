import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Ambil semua siswa (opsional filter ?kelas_id=1)
router.get("/", async (req, res, next) => {
  const { kelas_id } = req.query;
  try {
    const query = kelas_id ? "SELECT * FROM siswa WHERE kelas_id = ?" : "SELECT * FROM siswa";
    const [rows] = await pool.query(query, kelas_id ? [kelas_id] : []);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Tambah siswa ke kelas
router.post("/", async (req, res, next) => {
  const { kelas_id, nama, nis, tim_default = "A" } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO siswa (kelas_id, nama, nis, tim_default) VALUES (?, ?, ?, ?)",
      [kelas_id, nama, nis, tim_default]
    );
    res.status(201).json({ id: result.insertId, message: "Siswa berhasil ditambahkan" });
  } catch (err) {
    next(err);
  }
});

export default router;