import mongoose from "mongoose";
import connectDB from "../config/database.js";
import User from "../models/user.js";

const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_PHONE } = process.env;

if (!ADMIN_EMAIL || !ADMIN_PHONE || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
  console.log("Add ADMIN_EMAIL, ADMIN_PHONE and ADMIN_PASSWORD (8+ characters) to .env");
  process.exit(1);
}

await connectDB();

try {
  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existing) {
    console.log("A user with this email already exists. Nothing changed.");
  } else {
    await User.create({
      name: "Admin",
      email: ADMIN_EMAIL,
      phone: ADMIN_PHONE,
      password: ADMIN_PASSWORD,
      role: "admin",
    });
    console.log("Admin created");
  }
} catch (error) {
  console.log("Could not create admin:", error.message);
}

await mongoose.disconnect();
