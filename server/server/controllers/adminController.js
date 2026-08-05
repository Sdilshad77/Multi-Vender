import User from "../models/User.js";
import Product from "../models/Product.js";
import SupplierProfile from "../models/SupplierProfile.js";
import Inquiry from "../models/Inquiry.js";
import asyncHandler from "../utils/asyncHandler.js";
import cloudinary from "../config/cloudinary.js";

// Admin Dashboard
export const getDashboard = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();

  const totalBuyers = await User.countDocuments({
    role: "buyer",
  });

  const totalSuppliers = await User.countDocuments({
    role: "supplier",
  });

  const totalProducts = await Product.countDocuments();

  const totalInquiries = await Inquiry.countDocuments();

  const pendingSuppliers = await User.countDocuments({
    role: "supplier",
    isApproved: false,
  });

  const recentSupplierDocs = await User.find({ role: "supplier" })
    .sort({ createdAt: -1 })
    .limit(5)
    .select("_id isApproved createdAt")
    .populate("supplierProfile", "companyName isVerified");

  const recentSuppliers = recentSupplierDocs.map((s) => ({
    _id: s._id,
    companyName: s.supplierProfile?.companyName || s.name || "Supplier",
    isVerified: s.supplierProfile?.isVerified || false,
    isApproved: s.isApproved,
    createdAt: s.createdAt,
  }));

  const recentProducts = await Product.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .populate("supplier", "companyName")
    .populate("category", "name");

  const recentUsers = await User.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select("name role createdAt");

  const recentActivity = [
    ...recentUsers.map((u) => ({
      id: `user-${u._id}`,
      type: "user",
      text: `${u.name} joined as ${u.role}`,
      createdAt: u.createdAt,
    })),
    ...recentSupplierDocs.map((s) => ({
      id: `supplier-${s._id}`,
      type: "supplier",
      text: `${s.supplierProfile?.companyName || s.name} ${
        s.isApproved ? "was approved" : "registered"
      }`,
      createdAt: s.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  res.status(200).json({
    success: true,
    dashboard: {
      totalUsers,
      totalBuyers,
      totalSuppliers,
      totalProducts,
      totalInquiries,
      pendingSuppliers,
      recentSuppliers,
      recentProducts,
      recentActivity,
    },
  });
});

// =======================================
// Get All Users
// =======================================
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");

  res.status(200).json({
    success: true,
    total: users.length,
    users,
  });
});

// =======================================
// Get All Suppliers
// =======================================
export const getAllSuppliers = asyncHandler(async (req, res) => {
  const suppliers = await User.find({
    role: "supplier",
  })
    .select("-password")
    .populate("supplierProfile", "companyName logo address");

  res.status(200).json({
    success: true,
    total: suppliers.length,
    suppliers,
  });
});

// =======================================
// Approve Supplier
// =======================================
export const approveSupplier = asyncHandler(async (req, res) => {
  const supplier = await User.findById(req.params.id);

  if (!supplier || supplier.role !== "supplier") {
    res.status(404);
    throw new Error("Supplier not found");
  }

  supplier.isApproved = true;

  await supplier.save();

  res.status(200).json({
    success: true,
    message: "Supplier Approved Successfully",
    supplier,
  });
});

// =======================================
// Reject Supplier
// =======================================
export const rejectSupplier = asyncHandler(async (req, res) => {
  const supplier = await User.findById(req.params.id);

  if (!supplier || supplier.role !== "supplier") {
    res.status(404);
    throw new Error("Supplier not found");
  }

  supplier.isApproved = false;

  await supplier.save();

  res.status(200).json({
    success: true,
    message: "Supplier Rejected Successfully",
    supplier,
  });
});

// =======================================
// Block User
// =======================================
export const blockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.role === "admin") {
    res.status(400);
    throw new Error("Admin accounts cannot be blocked");
  }

  user.isBlocked = true;

  await user.save();

  res.status(200).json({
    success: true,
    message: "User Blocked Successfully",
    user,
  });
});

// =======================================
// Unblock User
// =======================================
export const unblockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.isBlocked = false;

  await user.save();

  res.status(200).json({
    success: true,
    message: "User Unblocked Successfully",
    user,
  });
});

// =======================================
// Admin Get All Products
// =======================================
export const getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find()
    .populate("supplier", "companyName")
    .populate("category", "name")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: products.length,
    products,
  });
});

// =======================================
// Admin Delete Product
// =======================================
export const deleteProductByAdmin = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  await Promise.allSettled(
    product.images.map((img) =>
      img.public_id
        ? cloudinary.uploader.destroy(img.public_id)
        : Promise.resolve(),
    ),
  );

  await product.deleteOne();

  res.status(200).json({
    success: true,
    message: "Product Deleted Successfully",
  });
});