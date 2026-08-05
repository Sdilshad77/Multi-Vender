import Category from "../models/Category.js";
import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHandler.js";
import slugify from "slugify";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Create Category
export const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const exists = await Category.findOne({
    name: { $regex: new RegExp(`^${escapeRegex(name)}$`, "i") },
  });

  if (exists) {
    res.status(400);
    throw new Error("Category already exists");
  }

  const category = await Category.create({
    name,
    slug: slugify(name, { lower: true }),
    description,
  });

  res.status(201).json({
    success: true,
    message: "Category Created Successfully",
    category,
  });
});

// Get Categories
export const getCategories = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const search = req.query.search || "";

  const query = {
    name: {
      $regex: search,
      $options: "i",
    },
  };

  const total = await Category.countDocuments(query);

  const categories = await Category.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    total,
    page,
    pages: Math.ceil(total / limit),
    categories,
  });
});

// Get Single Category
export const getCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  res.json({
    success: true,
    category,
  });
});

// Update Category
export const updateCategory = asyncHandler(async (req, res) => {
  const { name, description, status } = req.body;

  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  category.name = name || category.name;
  category.slug = slugify(name || category.name, { lower: true });
  category.description = description ?? category.description;

  if (typeof status === "boolean") {
    category.status = status;
  }

  await category.save();

  res.json({
    success: true,
    message: "Category Updated Successfully",
    category,
  });
});

// Delete Category
export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  const linkedProducts = await Product.countDocuments({ category: category._id });

  if (linkedProducts > 0) {
    res.status(400);
    throw new Error(
      `Cannot delete category — ${linkedProducts} product(s) are linked to it. Remove or recategorize them first.`,
    );
  }

  await category.deleteOne();

  res.json({
    success: true,
    message: "Category Deleted Successfully",
  });
});
