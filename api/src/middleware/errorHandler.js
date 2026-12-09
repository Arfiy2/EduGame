export function errorHandler(err, req, res, next) {
  console.error("Server Error:", err.stack || err.message);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: "ERROR",
    message: err.message || "Terjadi kesalahan pada server internal.",
  });
}