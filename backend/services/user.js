import User from "../models/user.js";
import { NotFoundError } from "../errors/not-found.js";

// Create a new user and return it WITHOUT the password
export const create = async (data) => {
  const user = await User.create(data);
  const { password, ...userWithoutPassword } = user.toObject();
  return userWithoutPassword;
};

// Return a single user by email. KEEPS password (needed for login)
export const getUserByEmail = async (email) => {
  const user = await User.findOne({ email });
  if (!user) throw new NotFoundError("User not found!");
  return user;
};
