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

  const categories = await Category.find().select("name");
  const suppliers = await SupplierProfile.find().select("companyName");
  const catByName = Object.fromEntries(categories.map((c) => [c.name.toLowerCase(), c._id]));
  const supplier = suppliers[0]?._id;

  const products = await Product.find();
  let fixed = 0;

  for (const p of products) {
    let changed = false;

    if (!categories.some((c) => c._id.equals(p.category))) {
      const name = (p.productName || "").toLowerCase();
      let target = null;
      if (name.includes("creatine")) target = catByName["creatine"];
      else if (name.includes("mass gainer")) target = catByName["mass gainer"];
      else if (name.includes("protein") || name.includes("whey")) target = catByName["protein"];
      else target = catByName["mobile accessories"];

      if (target) {
        p.category = target;
        changed = true;
      }
    }

    if (!supplier || !suppliers.some((s) => s._id.equals(p.supplier))) {
      if (supplier) {
        p.supplier = supplier;
        changed = true;
      }
    }

    if (changed) {
      await p.save();
      fixed += 1;
      console.log(`FIXED: ${p.productName} -> category=${p.category} supplier=${p.supplier}`);
    }
  }

  console.log(`\nTotal products fixed: ${fixed}`);
  await mongoose.disconnect();
};

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});