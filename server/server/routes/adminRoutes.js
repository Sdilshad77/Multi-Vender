import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

import {
  getDashboard,
  getAllUsers,
  getAllSuppliers,
  approveSupplier,
  rejectSupplier,
  blockUser,
  unblockUser,
  getAllProducts,
  deleteProductByAdmin,
} from "../controllers/adminController.js";

const router = express.Router();

// Dashboard
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin"),
  getDashboard
);

// Users
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

router.put(
  "/users/:id/block",
  protect,
  authorizeRoles("admin"),
  blockUser
);

router.put(
  "/users/:id/unblock",
  protect,
  authorizeRoles("admin"),
  unblockUser
);

// Suppliers
router.get(
  "/suppliers",
  protect,
  authorizeRoles("admin"),
  getAllSuppliers
);

router.put(
  "/suppliers/:id/approve",
  protect,
  authorizeRoles("admin"),
  approveSupplier
);

router.put(
  "/suppliers/:id/reject",
  protect,
  authorizeRoles("admin"),
  rejectSupplier
);

// Products
router.get(
  "/products",
  protect,
  authorizeRoles("admin"),
  getAllProducts
);

router.delete(
  "/products/:id",
  protect,
  authorizeRoles("admin"),
  deleteProductByAdmin
);

export default router;