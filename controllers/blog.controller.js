import { Blogs } from "../models/blog.model.js";
import { handleResponse } from "../utils/handleResponse.js";
//create blog
export const createBlog = async (req, res) => {
  try {
    const { title, description, image } = req.body;
    const creator = req.user._id;

    if (!title || !description || !image) {
      return handleResponse(
        res,
        400,
        false,
        "Title, description, and image are required"
      );
    }

    // Check for duplicate blog title
    const existingBlog = await Blogs.findOne({
      title: { $regex: `^${title}$`, $options: "i" },
    });
    if (existingBlog) {
      return handleResponse(
        res,
        400,
        false,
        "A blog with this title already exists"
      );
    }

    const newBlog = new Blogs({ title, description, image, creator });
    const savedBlog = await newBlog.save();

    return handleResponse(
      res,
      201,
      true,
      "Blog created successfully",
      savedBlog
    );
  } catch (error) {
    console.error("Error creating blog:", error);
    return handleResponse(res, 500, false, "Error creating blog", {
      error: error.message,
    });
  }
};

// get all blogs
export const getAllBlogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const blogs = await Blogs.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalBlogs = await Blogs.countDocuments();
    const totalPages = Math.ceil(totalBlogs / limit);

    return handleResponse(res, 200, true, "Blogs fetched successfully", {
      blogs,
      totalBlogs,
      totalPages,
      currentPage: page,
      limit,
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return handleResponse(res, 500, false, "Error fetching blogs", {
      error: error.message,
    });
  }
};

// get blog by id
export const getBlogById = async (req, res) => {
  try {
    const { blogId } = req.params;

    const blog = await Blogs.findById(blogId);

    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }

    return handleResponse(res, 200, true, "Blog fetched successfully", blog);
  } catch (error) {
    console.error("Error fetching blog:", error);
    return handleResponse(res, 500, false, "Error fetching blog", {
      error: error.message,
    });
  }
};

//update blog
export const updateBlog = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { title, description, image } = req.body;

    const blog = await Blogs.findById(blogId);
    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }

    // Check for duplicate blog title
    if (title) {
      const existingBlog = await Blogs.findOne({
        _id: { $ne: blogId },
        title: { $regex: `^${title}$`, $options: "i" },
      });
      if (existingBlog)
        return handleResponse(
          res,
          400,
          false,
          "A blog with this title already exists"
        );
      blog.title = title;
    }

    blog.description = description || blog.description;
    blog.image = image || blog.image;

    const updatedBlog = await blog.save();

    return handleResponse(
      res,
      200,
      true,
      "Blog updated successfully",
      updatedBlog
    );
  } catch (error) {
    console.error("Error updating blog:", error);
    return handleResponse(res, 500, false, "Error updating blog", {
      error: error.message,
    });
  }
};

//delete blog
export const deleteBlog = async (req, res) => {
  try {
    const { blogId } = req.params;

    const blog = await Blogs.findByIdAndDelete(blogId);
    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }

    return handleResponse(res, 200, true, "Blog deleted successfully");
  } catch (error) {
    console.error("Error deleting blog:", error);
    return handleResponse(res, 500, false, "Error deleting blog", {
      error: error.message,
    });
  }
};

// Get a blog by slug
export const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    // Fetch the blog using the slug
    const blog = await Blogs.findOne({ slug });

    // Check if blog exists
    if (!blog) {
      return handleResponse(res, 404, false, "Blog not found");
    }
    return handleResponse(res, 200, true, "Successfully found blog", {
      blog,
    });
  } catch (error) {
    console.error("Error fetching blog by slug:", error);
    return handleResponse(
      res,
      500,
      false,
      "Error while fetching blog by slug",
      {
        error: error.message,
      }
    );
  }
};
