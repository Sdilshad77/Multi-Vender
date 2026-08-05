import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", ".env") });

import Product from "../server/models/Product.js";
import Category from "../server/models/Category.js";
import SupplierProfile from "../server/models/SupplierProfile.js";

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const products = await Product.find().select("productName category supplier");
  const categories = await Category.find().select("name");
  const suppliers = await SupplierProfile.find().select("companyName");

  console.log("=== CATEGORIES IN DB ===");
  categories.forEach((c) => console.log(`${c._id} -> ${c.name}`));

  console.log("\n=== SUPPLIERS IN DB ===");
  suppliers.forEach((s) => console.log(`${s._id} -> ${s.companyName}`));

  console.log("\n=== PRODUCTS (raw refs) ===");
  products.forEach((p) => {
    const catOk = categories.some((c) => c._id.equals(p.category));
    const supOk = suppliers.some((s) => s._id.equals(p.supplier));
    console.log(
      `${p.productName} | category=${p.category} (${catOk ? "OK" : "DANGLING"}) | supplier=${p.supplier} (${supOk ? "OK" : "DANGLING"})`,
    );
  });

  await mongoose.disconnect();
};

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
