import { userService } from "../users/users.service.js";
import { authService } from "./auth.service.js";

export const register = async (req, res) => {
  const data = await userService.addUser(req.body);
  res.status(201).json(data)
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const data = await authService.login(email, password);
  res.json(data)
};
