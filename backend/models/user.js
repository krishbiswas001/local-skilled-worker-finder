import { Schema, model } from "mongoose";
import { hash } from "bcrypt";

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        message: "Invalid email address",
      },
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      match: [/^9[78]\d{8}$/, "Invalid Nepal mobile number"],
    },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["customer", "worker", "admin"],
      default: "customer",
    },
    status: {
      type: String,
      enum: ["active", "suspended", "banned"],
      default: "active",
    },
    language: { type: String, enum: ["en", "ne"], default: "en" },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await hash(this.password, 10);
  }
});

UserSchema.pre("findOneAndUpdate", async function () {
  if (this.getUpdate().password) {
    this.getUpdate().password = await hash(this.getUpdate().password, 10);
  }
});

const User = model("User", UserSchema);
export default User;
