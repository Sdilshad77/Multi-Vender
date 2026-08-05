import express from "express";

import {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";

import {
  registerValidation,
  loginValidation,
} from "../validators/authValidator.js";

const router = express.Router();

router.post("/register", registerValidation, validate, register);

router.post("/login", loginValidation, validate, login);

router.post("/logout", logout);

router.get("/profile", protect, getProfile);

router.put("/profile", protect, updateProfile);

export default router;
