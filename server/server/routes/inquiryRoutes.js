import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import { inquiryValidation } from "../validators/inquiryValidator.js";
import {
  createInquiry,
  getMyInquiries,
  getSupplierInquiries,
  replyInquiry,
  updateInquiryStatus,
} from "../controllers/inquiryController.js";

const router = express.Router();

// Buyer Routes

// Send Inquiry
router.post(
  "/",
  protect,
  authorizeRoles("buyer"),
  inquiryValidation,
  createInquiry,
);

// My Inquiry History
router.get("/my", protect, authorizeRoles("buyer"), getMyInquiries);

// Supplier Routes

// All Supplier Inquiries
router.get(
  "/supplier",
  protect,
  authorizeRoles("supplier"),
  getSupplierInquiries,
);

// Reply Inquiry
router.put("/:id/reply", protect, authorizeRoles("supplier"), replyInquiry);

// Update Inquiry Status (Admin or the inquiry's own supplier)
router.put(
  "/:id/status",
  protect,
  authorizeRoles("admin", "supplier"),
  updateInquiryStatus,
);

export default router;
