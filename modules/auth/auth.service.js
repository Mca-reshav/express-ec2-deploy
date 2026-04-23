import { User } from "../../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../../utils/jwt.util.js";

export const authService = {
  login: async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) throw new Error("User not found");

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) throw new Error("Invalid credentials");

    const token = generateToken(user._id);

    return { user, token };
  },
};
