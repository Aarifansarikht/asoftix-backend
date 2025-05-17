import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema(
  {
    title: { type: String },
    description: { type: String },
    image: { type: Array },
  },
  { versionKey: false, timestamps: true }
);

export const Blogs = mongoose.model("Blogs", blogSchema);
