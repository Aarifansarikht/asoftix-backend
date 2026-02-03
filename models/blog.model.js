import mongoose, { Schema } from "mongoose";

/* ---------------- SUB SCHEMAS ---------------- */
const TocSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
  },
  { _id: false }
);

const ContentSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["p", "h2", "blockquote", "ul"],
      required: true,
    },
    text: String,
    id: String,
    items: [String],
  },
  { _id: false }
);

const AuthorSchema = new Schema(
  {
    name: String,
    role: String,
    avatar: String,
  },
  { _id: false }
);

/* ---------------- BLOG SCHEMA ---------------- */
const blogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },

   category: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Categories",
  required: true,
},


    image: { type: String, required: true },

    date: { type: String, required: true },

    readTime: { type: String, required: true },

    author: AuthorSchema,

    toc: [TocSchema],

    content: [ContentSchema],
  },
  { timestamps: true, versionKey: false }
);

/* ---------------- SLUG GENERATION ---------------- */
blogSchema.pre("validate", function (next) {
  if (this.isModified("title")) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  next();
});

export const Blogs =
  mongoose.models.Blogs || mongoose.model("Blogs", blogSchema);
