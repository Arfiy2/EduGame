import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import { initRealtime } from "./realtime/index.js";
import { errorHandler } from "./middleware/errorHandler.js";

// Import semua file routes
import authRoutes from "./routes/auth.routes.js";
import kelasRoutes from "./routes/kelas.routes.js";
import kuisRoutes from "./routes/kuis.routes.js";
import laporanRoutes from "./routes/laporan.routes.js";
import mobileRoutes from "./routes/mobile.routes.js";
import sesiRoutes from "./routes/sesi.routes.js";
import siswaRoutes from "./routes/siswa.routes.js";
import soalRoutes from "./routes/soal.routes.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Cek status server & database
app.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS hasil");
    res.json({ status: "OK", message: "API DOLAN aktif", db: rows[0] });
  } catch (err) {
    res.status(500).json({ status: "ERROR", message: err.message });
  }
});

// Daftarkan semua endpoint API
app.use("/api/auth", authRoutes);
app.use("/api/kelas", kelasRoutes);
app.use("/api/kuis", kuisRoutes);
app.use("/api/laporan", laporanRoutes);
app.use("/api/mobile", mobileRoutes);
app.use("/api/sesi", sesiRoutes);
app.use("/api/siswa", siswaRoutes);
app.use("/api/soal", soalRoutes);

// Jalankan Socket.io & Error Handler
initRealtime(server);
app.use(errorHandler);

server.listen(PORT, () => {
  console.log(`Server DOLAN berjalan di http://localhost:${PORT}`);
});