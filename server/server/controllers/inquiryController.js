import Inquiry from "../models/Inquiry.js";
import Product from "../models/Product.js";
import SupplierProfile from "../models/SupplierProfile.js";
import asyncHandler from "../utils/asyncHandler.js";

const INQUIRY_STATUSES = ["Pending", "Replied", "Closed"];

// Buyer Send Inquiry
export const createInquiry = asyncHandler(async (req, res) => {
  const { product, message } = req.body;

  const productExists = await Product.findById(product);

  if (!productExists) {
    res.status(404);
    throw new Error("Product not found");
  }

  const inquiry = await Inquiry.create({
    buyer: req.user._id,
    supplier: productExists.supplier,
    product,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Inquiry Sent Successfully",
    inquiry,
  });
});

// Buyer Inquiry History
export const getMyInquiries = asyncHandler(async (req, res) => {
  const inquiries = await Inquiry.find({
    buyer: req.user._id,
  })
    .populate("product", "productName price unit")
    .populate("supplier", "companyName")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: inquiries.length,
    inquiries,
  });
});

// Supplier All Inquiries
export const getSupplierInquiries = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  const inquiries = await Inquiry.find({
    supplier: supplier._id,
  })
    .populate("buyer", "name email")
    .populate("product", "productName")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: inquiries.length,
    inquiries,
  });
});

// Supplier Reply Inquiry
export const replyInquiry = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  const reply = (req.body.reply || "").trim();

  if (!reply) {
    res.status(400);
    throw new Error("Reply message is required");
  }

  if (reply.length > 2000) {
    res.status(400);
    throw new Error("Reply cannot exceed 2000 characters");
  }

  const inquiry = await Inquiry.findOne({
    _id: req.params.id,
    supplier: supplier._id,
  });

  if (!inquiry) {
    res.status(404);
    throw new Error("Inquiry not found");
  }

  inquiry.reply = reply;
  inquiry.status = "Replied";

  await inquiry.save();

  res.status(200).json({
    success: true,
    message: "Reply Sent Successfully",
    inquiry,
  });
});

// Update Inquiry Status
export const updateInquiryStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!INQUIRY_STATUSES.includes(status)) {
    res.status(400);
    throw new Error("Invalid inquiry status");
  }

  let inquiry;

  if (req.user.role === "supplier") {
    const supplier = await SupplierProfile.findOne({
      user: req.user._id,
    });

    if (!supplier) {
      res.status(404);
      throw new Error("Supplier profile not found");
    }

    inquiry = await Inquiry.findOne({
      _id: req.params.id,
      supplier: supplier._id,
    });
  } else {
    inquiry = await Inquiry.findById(req.params.id);
  }

  if (!inquiry) {
    res.status(404);
    throw new Error("Inquiry not found");
  }

  inquiry.status = status;

  await inquiry.save();

  res.status(200).json({
    success: true,
    message: "Inquiry Status Updated",
    inquiry,
  });
});
