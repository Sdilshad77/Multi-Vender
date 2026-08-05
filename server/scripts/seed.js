import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", ".env") });

import User from "../server/models/User.js";
import SupplierProfile from "../server/models/SupplierProfile.js";
import Category from "../server/models/Category.js";
import Product from "../server/models/Product.js";

const categories = [
  "Electronics",
  "Apparel & Textiles",
  "Health & Beauty",
  "Packaging Materials",
  "Office Supplies",
];

const products = [
  {
    name: "LED Emergency Rechargeable Lamp",
    brand: "BrightNow",
    unit: "Piece",
    price: 420,
    moq: 50,
    stock: 1200,
    description:
      "Rechargeable LED emergency lamp with 2 brightness modes. Ideal for retail and distribution. Comes with 1-year replacement warranty.",
  },
  {
    name: "Stainless Steel Water Bottle 1L",
    brand: "SteelPure",
    unit: "Piece",
    price: 350,
    moq: 100,
    stock: 800,
    description:
      "Double-wall vacuum insulated steel bottle, keeps liquids cold for 24 hours. BPA-free, leak-proof lid.",
  },
  {
    name: "Unisex Cotton Polo T-Shirt",
    brand: "UrbanThreads",
    unit: "Piece",
    price: 280,
    moq: 200,
    stock: 2500,
    description:
      "Premium combed cotton polo with reinforced collar. Available in 6 colours. Custom branding supported on bulk orders.",
  },
  {
    name: "Herbal Ayurvedic Hair Oil 200ml",
    brand: "AyurHerbs",
    unit: "Box",
    price: 180,
    moq: 500,
    stock: 900,
    description:
      "Ayurvedic hair oil with amla, bhringraj and coconut extracts. FSSAI certified, export quality packing.",
  },
  {
    name: "Corrugated Shipping Box (12x10x8 in)",
    brand: "PackRite",
    unit: "Packet",
    price: 24,
    moq: 1000,
    stock: 50000,
    description:
      "3-ply corrugated boxes ideal for e-commerce shipping. 100% recyclable, custom sizes available on request.",
  },
  {
    name: "A4 Paper Ream (500 Sheets)",
    brand: "DeskPro",
    unit: "Box",
    price: 275,
    moq: 100,
    stock: 6000,
    description:
      "80 GSM bright white copier paper, high smoothness for crisp prints. 100% virgin wood pulp.",
  },
  {
    name: "Wireless Bluetooth Earbuds",
    brand: "SoundPeak",
    unit: "Piece",
    price: 650,
    moq: 100,
    stock: 1500,
    description:
      "TWS earbuds with 30-hour total playtime, IPX4 water resistance and touch controls. 1-year warranty.",
  },
  {
    name: "Ceramic Dinner Set (12 Pieces)",
    brand: "HomeCraft",
    unit: "Box",
    price: 1450,
    moq: 30,
    stock: 300,
    description:
      "12-piece white ceramic dinner set — 4 plates, 4 bowls, 4 mugs. Microwave and dishwasher safe.",
  },
];

const img = (text) => `https://placehold.co/600x450/e2e8f0/1e293b?text=${encodeURIComponent(text)}`;

const createUser = async ({ name, email, password, role, isApproved }) => {
  const exists = await User.findOne({ email });
  if (exists) {
    console.log(`[skip] user ${email} already exists`);
    return exists;
  }
  const user = await User.create({ name, email, password, role, isApproved });
  console.log(`[ok]   user ${email} (${role})`);
  return user;
};

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  console.log("\n── Users ─────────────────────────────");
  const admin = await createUser({
    name: "TradeHub Admin",
    email: "admin@tradehub.in",
    password: "Admin@123",
    role: "admin",
    isApproved: true,
  });
  const supplierUser = await createUser({
    name: "Ramesh Kumar",
    email: "supplier@demo.in",
    password: "Supplier@123",
    role: "supplier",
    isApproved: true,
  });
  const buyer = await createUser({
    name: "Amit Sharma",
    email: "buyer@demo.in",
    password: "Buyer@123",
    role: "buyer",
    isApproved: true,
  });

  console.log("\n── Supplier profile ──────────────────");
  let profile = await SupplierProfile.findOne({ user: supplierUser._id });
  if (!profile) {
    profile = await SupplierProfile.create({
      user: supplierUser._id,
      companyName: "Sharma Distributors",
      gstNumber: "27AABCU9603R1ZM",
      email: "supplier@demo.in",
      phone: "+91 98765 43210",
      address: "124, Market Yard, Pune, Maharashtra 411037",
      website: "",
      description:
        "Wholesale distributor of consumer electronics, kitchenware and daily essentials with a 12-year track record across western India.",
      logo: { public_id: "", url: "" },
      isVerified: true,
    });
    supplierUser.supplierProfile = profile._id;
    await supplierUser.save();
    console.log(`[ok]   supplier profile ${profile.companyName}`);
  } else {
    console.log("[skip] supplier profile already exists");
  }

  console.log("\n── Categories ────────────────────────");
  const catIds = {};
  for (const name of categories) {
    const existing = await Category.findOne({
      name: { $regex: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
    });
    if (existing) {
      catIds[name] = existing._id;
      console.log(`[skip] category ${name}`);
    } else {
      const c = await Category.create({ name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") });
      catIds[name] = c._id;
      console.log(`[ok]   category ${name}`);
    }
  }

  console.log("\n── Products ──────────────────────────");
  const existingCount = await Product.countDocuments({ supplier: profile._id });
  if (existingCount > 0) {
    console.log("[skip] supplier already has products");
  } else {
    for (const p of products) {
      const categoryName = p.brand === "BrightNow" || p.brand === "SoundPeak" || p.brand === "SteelPure"
        ? "Electronics"
        : p.brand === "UrbanThreads"
          ? "Apparel & Textiles"
          : p.brand === "AyurHerbs"
            ? "Health & Beauty"
            : p.brand === "PackRite"
              ? "Packaging Materials"
              : "Office Supplies";
      await Product.create({
        supplier: profile._id,
        category: catIds[categoryName],
        productName: p.name,
        brand: p.brand,
        sku: `SKU-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        price: p.price,
        moq: p.moq,
        unit: p.unit,
        description: p.description,
        stock: p.stock,
        status: true,
        images: [{ public_id: "", url: img(p.name) }],
      });
      console.log(`[ok]   product ${p.name}`);
    }
  }

  console.log("\n── Summary ───────────────────────────");
  console.log(`Admin:    ${admin.email} / Admin@123`);
  console.log(`Supplier: ${supplierUser.email} / Supplier@123`);
  console.log(`Buyer:    ${buyer.email} / Buyer@123`);
  console.log("\nSeed completed ✔");

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("\nSeed failed:", err.message);
  process.exit(1);
});
