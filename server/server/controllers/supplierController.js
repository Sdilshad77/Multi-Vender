import Product from "../models/Product.js";
import Inquiry from "../models/Inquiry.js";
import SupplierProfile from "../models/SupplierProfile.js";
import asyncHandler from "../utils/asyncHandler.js";
import cloudinary from "../config/cloudinary.js";

// Create Supplier Profile
export const createSupplierProfile = asyncHandler(async (req, res) => {
  const {
    companyName,
    gstNumber,
    email,
    phone,
    address,
    website,
    description,
  } = req.body;

  const exists = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (exists) {
    res.status(400);
    throw new Error("Supplier profile already exists");
  }

  const profile = await SupplierProfile.create({
    user: req.user._id,
    companyName,
    gstNumber,
    email,
    phone,
    address,
    website,
    description,
    logo: req.file
      ? {
          public_id: req.file.filename,
          url: req.file.path,
        }
      : {
          public_id: "",
          url: "",
        },
  });

  req.user.supplierProfile = profile._id;
  await req.user.save();

  res.status(201).json({
    success: true,
    message: "Supplier Profile Created Successfully",
    profile,
  });
});

// Get Logged In Supplier Profile
export const getSupplierProfile = asyncHandler(async (req, res) => {
  const profile = await SupplierProfile.findOne({
    user: req.user._id,
  }).populate("user", "name email role");

  if (!profile) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  res.status(200).json({
    success: true,
    profile,
  });
});

// Update Supplier Profile
export const updateSupplierProfile = asyncHandler(async (req, res) => {
  const profile = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!profile) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  profile.companyName = req.body.companyName ?? profile.companyName;
  profile.gstNumber = req.body.gstNumber ?? profile.gstNumber;
  profile.email = req.body.email ?? profile.email;
  profile.phone = req.body.phone ?? profile.phone;
  profile.address = req.body.address ?? profile.address;
  profile.website = req.body.website ?? profile.website;
  profile.description = req.body.description ?? profile.description;

  if (req.file) {
    if (profile.logo?.public_id) {
      await cloudinary.uploader.destroy(profile.logo.public_id).catch(() => {});
    }
    profile.logo = {
      public_id: req.file.filename,
      url: req.file.path,
    };
  }

  if (req.body.removeLogo === "true") {
    if (profile.logo?.public_id) {
      await cloudinary.uploader.destroy(profile.logo.public_id).catch(() => {});
    }
    profile.logo = {
      public_id: "",
      url: "",
    };
  }

  await profile.save();

  res.status(200).json({
    success: true,
    message: "Supplier Profile Updated Successfully",
    profile,
  });
});

// Get All Suppliers
export const getAllSuppliers = asyncHandler(async (req, res) => {
  const suppliers = await SupplierProfile.find()
    .populate("user", "name email role")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: suppliers.length,
    suppliers,
  });
});
// Get Single Supplier
export const getSupplierById = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findById(req.params.id).populate(
    "user",
    "name email role"
  );

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier not found");
  }

  res.status(200).json({
    success: true,
    supplier,
  });
});

// Delete Supplier
export const deleteSupplier = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findById(req.params.id);

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier not found");
  }

  if (supplier.logo?.public_id) {
    await cloudinary.uploader.destroy(supplier.logo.public_id).catch(() => {});
  }

  const products = await Product.find({ supplier: supplier._id });
  await Promise.allSettled(
    products.flatMap((p) =>
      p.images.map((img) =>
        img.public_id
          ? cloudinary.uploader.destroy(img.public_id)
          : Promise.resolve(),
      ),
    ),
  );

  await Product.deleteMany({ supplier: supplier._id });
  await Inquiry.deleteMany({ supplier: supplier._id });
  await supplier.deleteOne();

  res.status(200).json({
    success: true,
    message: "Supplier deleted successfully",
  });
});

// Supplier Dashboard
export const getSupplierDashboard = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  // Total Products
  const totalProducts = await Product.countDocuments({
    supplier: supplier._id,
  });

  // All Supplier Products
  const products = await Product.find({
    supplier: supplier._id,
  });

  // Total Stock
  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  // Total Inquiries
  const totalInquiries = await Inquiry.countDocuments({
    supplier: supplier._id,
  });

  // Pending
  const pendingInquiries = await Inquiry.countDocuments({
    supplier: supplier._id,
    status: "Pending",
  });

  // Replied
  const repliedInquiries = await Inquiry.countDocuments({
    supplier: supplier._id,
    status: "Replied",
  });

  // Closed
  const closedInquiries = await Inquiry.countDocuments({
    supplier: supplier._id,
    status: "Closed",
  });

  res.status(200).json({
    success: true,
    dashboard: {
      totalProducts,
      totalStock,
      totalInquiries,
      pendingInquiries,
      repliedInquiries,
      closedInquiries,
    },
  });
});