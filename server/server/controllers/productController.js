import Product from "../models/Product.js";
import Category from "../models/Category.js";
import SupplierProfile from "../models/SupplierProfile.js";
import asyncHandler from "../utils/asyncHandler.js";
import cloudinary from "../config/cloudinary.js";
import { v4 as uuid } from "uuid";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Create Product
export const createProduct = asyncHandler(async (req, res) => {
  const {
    productName,
    category,
    brand,
    price,
    moq,
    unit,
    description,
    stock,
  } = req.body;

  // Check Supplier
  const supplier = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  // Check Category
  const categoryExists = await Category.findById(category);

  if (!categoryExists) {
    res.status(404);
    throw new Error("Category not found");
  }

  // Upload Images
  const images = [];

  if (req.files && req.files.length > 0) {
    req.files.forEach((file) => {
      images.push({
        public_id: file.filename,
        url: file.path,
      });
    });
  }

  // Auto SKU
  const sku = `SKU-${uuid().substring(0, 8).toUpperCase()}`;

  const product = await Product.create({
    supplier: supplier._id,
    category,
    productName,
    brand,
    sku,
    price,
    moq,
    unit,
    description,
    stock,
    images,
  });

  res.status(201).json({
    success: true,
    message: "Product Created Successfully",
    product,
  });
});

// Get My Products
export const getMyProducts = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  const products = await Product.find({
    supplier: supplier._id,
  })
    .populate("category", "name")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    total: products.length,
    products,
  });
});

// Get All Products
// Get All Products (Search + Filter + Pagination)
export const getAllProducts = asyncHandler(async (req, res) => {
  const {
    keyword,
    category,
    brand,
    minPrice,
    maxPrice,
    sort,
    page = 1,
    limit = 10,
  } = req.query;

  const query = {};

  // Search
  if (keyword) {
    query.productName = {
      $regex: escapeRegex(keyword),
      $options: "i",
    };
  }

  // Category Filter
  if (category) {
    query.category = category;
  }

  // Brand Filter
  if (brand) {
    query.brand = {
      $regex: escapeRegex(brand),
      $options: "i",
    };
  }

  // Price Filter
  if (minPrice || maxPrice) {
    query.price = {};

    if (minPrice && !Number.isNaN(Number(minPrice))) {
      query.price.$gte = Number(minPrice);
    }

    if (maxPrice && !Number.isNaN(Number(maxPrice))) {
      query.price.$lte = Number(maxPrice);
    }
  }

  // Only show products that are live (not marked unavailable)
  query.status = { $ne: false };

  const currentPage = Math.max(1, Number(page) || 1);
  const pageLimit = Math.min(50, Math.max(1, Number(limit) || 10));

  const sortOrder =
    sort === "price_asc"
      ? { price: 1 }
      : sort === "price_desc"
        ? { price: -1 }
        : { createdAt: -1 };

  const totalProducts = await Product.countDocuments(query);

  const products = await Product.find(query)
    .populate("category", "name")
    .populate("supplier", "companyName")
    .skip((currentPage - 1) * pageLimit)
    .limit(pageLimit)
    .sort(sortOrder);

  res.status(200).json({
    success: true,
    totalProducts,
    currentPage,
    totalPages: Math.ceil(totalProducts / pageLimit),
    products,
  });
});

// Get Single Product
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
    .populate("category", "name")
    .populate("supplier");

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.status(200).json({
    success: true,
    product,
  });
});

// Update Product
export const updateProduct = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  const product = await Product.findOne({
    _id: req.params.id,
    supplier: supplier._id,
  });

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  // Category Validation
  if (req.body.category) {
    const categoryExists = await Category.findById(req.body.category);

    if (!categoryExists) {
      res.status(404);
      throw new Error("Category not found");
    }

    product.category = req.body.category;
  }

  product.productName = req.body.productName ?? product.productName;
  product.brand = req.body.brand ?? product.brand;
  product.price = req.body.price ?? product.price;
  product.moq = req.body.moq ?? product.moq;
  product.unit = req.body.unit ?? product.unit;
  product.description = req.body.description ?? product.description;
  product.stock = req.body.stock ?? product.stock;

  if (req.body.status !== undefined) {
    product.status = req.body.status === "false" ? false : Boolean(req.body.status);
  }

  if (req.files && req.files.length > 0) {
    // Remove previously uploaded images from Cloudinary
    await Promise.allSettled(
      product.images.map((img) =>
        img.public_id
          ? cloudinary.uploader.destroy(img.public_id)
          : Promise.resolve(),
      ),
    );
    product.images = req.files.map((file) => ({
      public_id: file.filename,
      url: file.path,
    }));
  }

  await product.save();

  res.status(200).json({
    success: true,
    message: "Product Updated Successfully",
    product,
  });
});

// Delete Product
export const deleteProduct = asyncHandler(async (req, res) => {
  const supplier = await SupplierProfile.findOne({
    user: req.user._id,
  });

  if (!supplier) {
    res.status(404);
    throw new Error("Supplier profile not found");
  }

  const product = await Product.findOne({
    _id: req.params.id,
    supplier: supplier._id,
  });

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