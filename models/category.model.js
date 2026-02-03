import mongoose, { Schema } from "mongoose";

const categoriesSchema = new Schema(
  {
    categoryName: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["Blog Post", "Product", "Service"],
      default: "Blog Post",
      required: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Categories =
  mongoose.models.Categories ||
  mongoose.model("Categories", categoriesSchema);
