import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String },
    image: { type: Array },
    description: { type: String },
    price: { type: Number },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Categories",
      required: true,
    },
    flavour: { type: String },
    dosage: { type: String },
    composition: { type: String },
    packaging: { type: String },
    indicationUses: { type: String },
  },
  { versionKey: false, timestamps: true }
);

export const Products = mongoose.model("Products", productSchema);
