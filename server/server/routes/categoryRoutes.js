import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import validate from "../middleware/validate.js";

import {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import { categoryValidation } from "../validators/categoryValidator.js";

const router = express.Router();

// Public
router.get("/", getCategories);
router.get("/:id", getCategory);

// Admin
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  categoryValidation,
  validate,
  createCategory
);

router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  categoryValidation,
  validate,
  updateCategory
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteCategory
);

export default router;