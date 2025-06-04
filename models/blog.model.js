import mongoose, { Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

const blogSchema = new Schema(
  {
    title: { type: String },
    description: { type: String },
    image: { type: Array },
    slug: { type: String },
  },
  { versionKey: false, timestamps: true }
);

// Pre-save hook to generate the slug before saving the blog
blogSchema.pre("save", function (next) {
  if (this.title) {
    const slugBase = this.title.replace(/\s+/g, "-").toLowerCase(); // Replace spaces with hyphens
    const uniqueId = uuidv4().slice(0, 5); // Generate a unique suffix
    this.slug = `${slugBase}-${uniqueId}`;
  }
  next();
});

export const Blogs = mongoose.model("Blogs", blogSchema);
