import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Rekap nilai peserta sesi & akurasi per level Bloom
router.get("/", async (req, res, next) => {
  try {
    const [peringkat] = await pool.query(`
      SELECT ps.id, s.nama AS name, s.nis, ps.tim, ps.poin AS score
      FROM peserta_sesi ps
      JOIN siswa s ON ps.siswa_id = s.id
      ORDER BY ps.poin DESC
    `);

    const [bloomStats] = await pool.query(`
      SELECT so.bloom, COUNT(j.id) AS total_dijawab, SUM(j.benar) AS total_benar
      FROM jawaban j
      JOIN soal so ON j.soal_id = so.id
      GROUP BY so.bloom
      ORDER BY so.bloom ASC
    `);

    res.json({ peringkat, bloomStats });
  } catch (err) {
    next(err);
  }
});

export default router;