class AppError extends Error {
  constructor(message, statusCode) {
    super(message); // mensaje del error

    this.statusCode = statusCode; // código HTTP (400, 404, etc)
    this.isOperational = true; // opcional (para distinguir errores esperados)
  }
}

export default AppError;