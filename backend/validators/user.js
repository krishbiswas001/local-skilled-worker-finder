import { body } from "express-validator";
import User from "../models/user.js";
import { validate } from "./validate.js";
import { ValidationError } from "../errors/validation.js";

// Keep Gmail dots and +tags, so the email is saved as the person typed it
const emailOptions = { gmail_remove_dots: false, gmail_remove_subaddress: false };

export const createUserValidator = [
  body("name").trim().notEmpty().withMessage("Name is required").escape(),
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email")
    .normalizeEmail(emailOptions).trim()
    .custom(async (value) => {
      const user = await User.findOne({ email: value });
      if (user) throw new ValidationError("This email has already been taken");
      return true;
    }),
  body("phone")
    .trim()
    .notEmpty().withMessage("Phone is required")
    .matches(/^9[78]\d{8}$/).withMessage("Invalid Nepal mobile number"),
  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long")
    .trim(),
  body("role")
    .optional()
    .isIn(["customer", "worker"]).withMessage("Role must be customer or worker"),
  validate,
];

export const loginValidator = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email")
    .normalizeEmail(emailOptions).trim(),
  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long")
    .trim(),
  validate,
];
