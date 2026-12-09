import express from "express";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

const router = express.Router();

// Login Guru
router.post("/login", async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query("SELECT * FROM guru WHERE email = ?", [email]);
    if (rows.length === 0) return res.status(401).json({ message: "Email tidak ditemukan" });

    const guru = rows[0];
    if (guru.password_hash !== password) {
      return res.status(401).json({ message: "Password salah" });
    }

    const token = jwt.sign(
      { id: guru.id, email: guru.email, role: "guru" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: guru.id,
        name: guru.nama,
        email: guru.email,
        mapel: guru.mapel,
        sekolah: guru.sekolah,
        role: "guru",
      },
    });
  } catch (err) {
    next(err);
  }
});

// Register Guru Baru
router.post("/register", async (req, res, next) => {
  const { nama, email, password, mapel, sekolah } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO guru (nama, email, password_hash, mapel, sekolah) VALUES (?, ?, ?, ?, ?)",
      [nama, email, password, mapel || null, sekolah || null]
    );
    res.status(201).json({ id: result.insertId, message: "Registrasi guru berhasil" });
  } catch (err) {
    next(err);
  }
});

export default router;