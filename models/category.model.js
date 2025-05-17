import mongoose, { Schema } from "mongoose";

const categoriesSchema = new Schema(
  {
    categoryName: { type: String },
    description: { type: String },
  },
  { versionKey: false, timestamps: true }
);

export const Categories = mongoose.model(
  "Categories",
  categoriesSchema
);
