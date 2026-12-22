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
  const { nama, name, email, password, mapel, sekolah } = req.body;
  const finalNama = (nama || name || "").trim();

  if (!finalNama || !email || !password) {
    return res.status(400).json({ message: "Nama, email, dan password wajib diisi!" });
  }

  try {
    // Cek apakah email sudah terdaftar
    const [existing] = await pool.query("SELECT id FROM guru WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: "Email sudah terdaftar!" });
    }

    const [result] = await pool.query(
      "INSERT INTO guru (nama, email, password_hash, mapel, sekolah) VALUES (?, ?, ?, ?, ?)",
      [finalNama, email, password, mapel || null, sekolah || null]
    );

    const guruId = result.insertId;

    // Langsung buat token JWT agar guru baru bisa langsung login & punya ruang sendiri
    const token = jwt.sign(
      { id: guruId, email, role: "guru" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      id: guruId,
      message: "Registrasi guru berhasil",
      token,
      user: {
        id: guruId,
        name: finalNama,
        email,
        mapel: mapel || null,
        sekolah: sekolah || null,
        role: "guru",
      },
    });
  } catch (err) {
    next(err);
  }
});