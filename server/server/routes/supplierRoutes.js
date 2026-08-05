import express from "express";
import { supplierValidation } from "../validators/supplierValidator.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import upload from "../middleware/upload.js";

import {
  createSupplierProfile,
  getSupplierProfile,
  updateSupplierProfile,
  getAllSuppliers,
  getSupplierById,
  deleteSupplier,
  getSupplierDashboard,
} from "../controllers/supplierController.js";

const router = express.Router();

  //  Supplier Routes

// Supplier Dashboard
router.get(
  "/dashboard",
  protect,
  authorizeRoles("supplier"),
  getSupplierDashboard
);

// Create Supplier Profile
router.post(
  "/profile",
  protect,
  authorizeRoles("supplier"),
  upload.single("logo"),
  supplierValidation,
  createSupplierProfile
);

// Get Logged In Supplier Profile
router.get(
  "/profile",
  protect,
  authorizeRoles("supplier"),
  getSupplierProfile
);

// Update Supplier Profile
router.put(
  "/profile",
  protect,
  authorizeRoles("supplier"),
  upload.single("logo"),
  supplierValidation,
  updateSupplierProfile
);

  //  Public Routes

// Get All Suppliers
router.get("/", getAllSuppliers);

// Get Single Supplier
router.get("/:id", getSupplierById);

  //  Admin Routes

// Delete Supplier
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteSupplier
);

export default router;