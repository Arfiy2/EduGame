import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Ambil semua soal beserta 4 opsi jawabannya
router.get("/", async (req, res, next) => {
  try {
    const [soalRows] = await pool.query(`
      SELECT s.id, s.kuis_id, s.teks AS question, s.bloom, s.kesulitan, s.durasi_detik, k.mapel AS category
      FROM soal s
      JOIN kuis k ON s.kuis_id = k.id
      ORDER BY s.id ASC
    `);
    const [opsiRows] = await pool.query("SELECT * FROM opsi ORDER BY soal_id, huruf ASC");

    const formatted = soalRows.map((s) => {
      const opsiSoal = opsiRows.filter((o) => o.soal_id === s.id);
      const kunci = opsiSoal.find((o) => o.is_kunci === 1);
      return {
        ...s,
        options: opsiSoal.map((o) => o.teks),
        answer: kunci ? kunci.teks : "",
      };
    });

    res.json(formatted);
  } catch (err) {
    next(err);
  }
});

// Tambah soal baru + opsi
router.post("/", async (req, res, next) => {
  const { kuis_id = 1, question, options, answer, bloom = "C1" } = req.body;
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();
    const [resultSoal] = await conn.query(
      "INSERT INTO soal (kuis_id, tipe, teks, bloom) VALUES (?, 'pg', ?, ?)",
      [kuis_id, question, bloom]
    );
    const soalId = resultSoal.insertId;
    const hurufList = ["A", "B", "C", "D"];

    for (let i = 0; i < options.length; i++) {
      const isKunci = options[i] === answer;
      await conn.query(
        "INSERT INTO opsi (soal_id, huruf, teks, is_kunci) VALUES (?, ?, ?, ?)",
        [soalId, hurufList[i], options[i], isKunci]
      );
    }

    await conn.commit();
    res.status(201).json({ id: soalId, message: "Soal berhasil disimpan" });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});

// Hapus soal
router.delete("/:id", async (req, res, next) => {
  try {
    await pool.query("DELETE FROM soal WHERE id = ?", [req.params.id]);
    res.json({ message: "Soal berhasil dihapus" });
  } catch (err) {
    next(err);
  }
});

export default router;