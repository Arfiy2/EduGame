import jwt from "jsonwebtoken";

export function authSiswa(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Akses ditolak: siswa belum masuk." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "siswa") {
      return res.status(403).json({ message: "Akses khusus untuk Siswa." });
    }
    req.siswa = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Token siswa tidak valid atau kedaluwarsa." });
  }
}