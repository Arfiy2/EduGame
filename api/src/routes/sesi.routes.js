import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Ambil semua sesi game
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT se.*, ku.judul AS judul_kuis, kl.nama AS nama_kelas
      FROM sesi se
      JOIN kuis ku ON se.kuis_id = ku.id
      JOIN kelas kl ON se.kelas_id = kl.id
      ORDER BY se.id DESC
    `);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Buat sesi game baru
router.post("/", async (req, res, next) => {
  const {
    guru_id = 1,
    kuis_id = 1,
    kelas_id = 1,
    nama,
    template = "speed_clash",
    mode = "arena",
    kode_room,
  } = req.body;

  try {
    const [result] = await pool.query(
      "INSERT INTO sesi (guru_id, kuis_id, kelas_id, nama, template, mode, kode_room, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'terjadwal')",
      [guru_id, kuis_id, kelas_id, nama, template, mode, kode_room]
    );
    res.status(201).json({ id: result.insertId, message: "Sesi game berhasil dibuat" });
  } catch (err) {
    next(err);
  }
});

export default router;