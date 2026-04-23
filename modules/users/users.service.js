import bcrypt from "bcryptjs";
import { User } from "../../models/user.model.js";

export const userService = {
  getUsers: async() => {
    return await User.find().select('-password');
  },
  addUser: async (data) => {
    const hashPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
      name: data.name,
      email: data.email,
      password: hashPassword,
    });

    return user;
  },
};
