import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import upload from "../middleware/upload.js";
import validate from "../middleware/validate.js";

import {
  createProduct,
  getMyProducts,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { productValidation } from "../validators/productValidator.js";

const router = express.Router();

/* Supplier Routes */

router.post(
  "/",
  protect,
  authorizeRoles("supplier"),
  upload.array("images", 5),
  productValidation,
  validate,
  createProduct,
);

router.get("/my-products", protect, authorizeRoles("supplier"), getMyProducts);

router.put(
  "/:id",
  protect,
  authorizeRoles("supplier"),
  upload.array("images", 5),
  productValidation,
  validate,
  updateProduct,
);

router.delete("/:id", protect, authorizeRoles("supplier"), deleteProduct);

/* Public Routes */

router.get("/", getAllProducts);
router.get("/:id", getProductById);



export default router;
