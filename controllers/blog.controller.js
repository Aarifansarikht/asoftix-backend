import { Blogs } from "../models/blog.model.js";
import { handleResponse } from "../utils/handleResponse.js";

/* ---------------- CREATE BLOG ---------------- */
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      category,
      image,
      date,
      readTime,
      author,
      toc,
      content,
    } = req.body;

    if (
      !title ||
      !category ||
      !image ||
      !date ||
      !readTime ||
      !content?.length
    ) {
      return handleResponse(res, 400, false, "All required fields missing");
    }

    // Duplicate title check
    const exists = await Blogs.findOne({
      title: { $regex: `^${title}$`, $options: "i" },
    });
    if (exists) {
      return handleResponse(res, 400, false, "Blog title already exists");
    }

    const blog = await Blogs.create({
      title,
      category,
      image,
      date,
      readTime,
      author,
      toc,
      content,
    });

    return handleResponse(res, 201, true, "Blog created successfully", blog);
  } catch (error) {
    return handleResponse(res, 500, false, "Error creating blog", {
      error: error.message,
    });
  }
};
/* ---------------- GET ALL BLOGS ---------------- */
export const getAllBlogs = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    /* ---------------- TITLE SEARCH ---------------- */
    const filter = {};

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i", // case-insensitive
      };
    }

    /* ---------------- QUERY ---------------- */
    const blogs = await Blogs.find(filter)
      .populate("category", "categoryName slug")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalBlogs = await Blogs.countDocuments(filter);

    return handleResponse(res, 200, true, "Blogs fetched successfully", {
      blogs,
      totalBlogs,
      totalPages: Math.ceil(totalBlogs / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return handleResponse(res, 500, false, "Error fetching blogs", {
      error: error.message,
    });
  }
};

/* ---------------- UPDATE BLOG ---------------- */
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blogs.findById(req.params.blogId);
    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }

    const fields = [
      "title",
      "category",
      "image",
      "date",
      "readTime",
      "author",
      "toc",
      "content",
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        blog[field] = req.body[field];
      }
    });

    await blog.save();

    return handleResponse(res, 200, true, "Blog updated successfully", blog);
  } catch (error) {
    return handleResponse(res, 500, false, "Error updating blog", {
      error: error.message,
    });
  }
};
/* ---------------- DELETE BLOG ---------------- */
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blogs.findByIdAndDelete(req.params.blogId);

    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }

    return handleResponse(res, 200, true, "Blog deleted successfully");
  } catch (error) {
    return handleResponse(res, 500, false, "Error deleting blog", {
      error: error.message,
    });
  }
};
/* ---------------- GET BLOG BY SLUG ---------------- */
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blogs.findOne({ slug: req.params.slug });

    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }

    return handleResponse(res, 200, true, "Blog fetched successfully", blog);
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching blog", {
      error: error.message,
    });
  }
};
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blogs.findById(req.params.id);

    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }

    return handleResponse(res, 200, true, "Blog fetched successfully", blog);
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching blog", {
      error: error.message,
    });
  }
};
