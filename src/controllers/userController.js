import { getUsersService, createUserService } from "../services/userService.js";

export function getUsers(req, res, next) {
  try {
    const users = getUsersService();
    res.json(users);
  } catch (error) {
    next(error);
  }
}

export function createUser(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = createUserService(email, password);

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}
