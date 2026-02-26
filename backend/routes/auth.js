import express from "express";
import { login, register } from "../controllers/AuthController.js";
const router = express.Router();

// Input validation middleware
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      success: false,
      message: "Email and password must be strings",
    });
  }
  next();
};

const validateRegister = (req, res, next) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and password are required",
    });
  }
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and password must be strings",
    });
  }
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters long",
    });
  }
  const validRoles = ["admin", "pharmacist", "user"];
  if (role && !validRoles.includes(role)) {
    return res.status(400).json({
      success: false,
      message: "Invalid role. Must be one of: admin, pharmacist, user",
    });
  }
  next();
};

router.post("/login", validateLogin, login);
router.post("/register", validateRegister, register);

export default router;
