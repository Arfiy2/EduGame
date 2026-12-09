import jwt from "jsonwebtoken";

export function authGuru(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Akses ditolak: token tidak ditemukan." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "guru") {
      return res.status(403).json({ message: "Akses khusus untuk Guru." });
    }
    req.guru = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Token guru tidak valid atau kedaluwarsa." });
  }
}