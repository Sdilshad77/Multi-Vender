import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SupplierProfile",
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
    },

    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    moq: {
      type: Number,
      required: true,
      min: 1,
    },

    unit: {
      type: String,
      enum: ["Piece", "Kg", "Gram", "Liter", "Box", "Packet", "Dozen"],
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    images: [
      {
        public_id: String,
        url: String,
      },
    ],

    stock: {
      type: Number,
      required: true,
      default: 0,
    },

    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const Product = mongoose.model("Product", productSchema);

export default Product;
