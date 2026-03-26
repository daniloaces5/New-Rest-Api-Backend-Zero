import AppError from "../errors/AppError.js";

export function getUsersService() {
  return ["user1", "user2"];
}

export function createUserService(email, password) {
  if (!email || !password) {
    throw new AppError("Faltan datos", 400);
  }

  if (!email.includes("@")) {
    throw new AppError("Email inválido", 400);
  }

  const user = {
    email,
    password: "hashed_" + password,
  };

  return user;
}
