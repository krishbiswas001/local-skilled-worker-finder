import { compare } from "bcrypt";
import { generateAccessToken } from "../config/jwt.js";
import { create, getUserByEmail } from "./user.js";
import { UnauthorizedError } from "../errors/unauthorized.js";
import { NotFoundError } from "../errors/not-found.js";

export const register = async (data) => {
  // Take only these fields, so nobody can set their own status
  const { name, email, phone, password, role } = data;
  const user = await create({ name, email, phone, password, role });
  return generateAccessToken({ userId: user._id });
};

export const login = async (data) => {
  let user;
  try {
    user = await getUserByEmail(data.email);
  } catch (error) {
    // Do not tell an attacker whether the email exists
    if (error instanceof NotFoundError) throw new UnauthorizedError();
    throw error;
  }

  if (!(await compare(data.password, user.password))) {
    throw new UnauthorizedError();
  }
  if (user.status !== "active") {
    throw new UnauthorizedError("This account is suspended or banned");
  }
  return generateAccessToken({ userId: user._id });
};
