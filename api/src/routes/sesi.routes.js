import express from "express";
import pool from "../config/db.js";
import { authGuru } from "../middleware/authGuru.js";

const router = express.Router();

// Ambil sesi game HANYA milik guru yang sedang login
router.get("/", authGuru, async (req, res, next) => {
  const guruId = req.user.id;
  try {
    const [rows] = await pool.query(
      `
      SELECT se.*, ku.judul AS judul_kuis, kl.nama AS nama_kelas
      FROM sesi se
      JOIN kuis ku ON se.kuis_id = ku.id
      JOIN kelas kl ON se.kelas_id = kl.id
      WHERE se.guru_id = ?
      ORDER BY se.id DESC
      `,
      [guruId]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Buat sesi game baru
router.post("/", authGuru, async (req, res, next) => {
  const guruId = req.user.id;
  const {
    kuis_id,
    kelas_id,
    nama,
    template = "speed_clash",
    mode = "arena",
    kode_room,
  } = req.body;

  try {
    const [result] = await pool.query(
      "INSERT INTO sesi (guru_id, kuis_id, kelas_id, nama, template, mode, kode_room, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'terjadwal')",
      [guruId, kuis_id, kelas_id, nama, template, mode, kode_room]
    );
    res.status(201).json({ id: result.insertId, message: "Sesi game berhasil dibuat" });
  } catch (err) {
    next(err);
  }
});

export default router;