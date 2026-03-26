function errorMiddleware(err, req, res, next) {
  console.log("💥 Error capturado:", err.message);

  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
}

export default errorMiddleware;