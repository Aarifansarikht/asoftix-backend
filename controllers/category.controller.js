import mongoose from "mongoose";
import { Categories } from "../models/category.model.js";
import { Products } from "../models/product.model.js";
import { handleResponse } from "../utils/handleResponse.js";

/* ---------------- CREATE CATEGORY ---------------- */
export const createCategory = async (req, res) => {
  try {
    const { categoryName, slug, type, description } = req.body;

    if (!categoryName || !slug || !type) {
      return handleResponse(
        res,
        400,
        false,
        "Category name, slug and type are required"
      );
    }

    // Check duplicate name
    const nameExists = await Categories.findOne({
      categoryName: { $regex: `^${categoryName}$`, $options: "i" },
    });
    if (nameExists) {
      return handleResponse(res, 400, false, "Category name already exists");
    }

    // Check duplicate slug
    const slugExists = await Categories.findOne({ slug });
    if (slugExists) {
      return handleResponse(res, 400, false, "Slug already exists");
    }

    const newCategory = await Categories.create({
      categoryName,
      slug,
      type,
      description,
    });

    return handleResponse(
      res,
      201,
      true,
      "Category created successfully",
      newCategory
    );
  } catch (error) {
    console.error(error);
    return handleResponse(res, 500, false, "Error creating category", {
      error: error.message,
    });
  }
};
/* ---------------- GET ALL CATEGORIES ---------------- */
export const getAllCategories = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const categories = await Categories.aggregate([
      {
        $lookup: {
          from: "blogs",
          localField: "_id",
          foreignField: "category",
          as: "blogs",
        },
      },
      {
        $addFields: {
          blogCount: { $size: "$blogs" },
        },
      },
      {
        $project: {
          blogs: 0,
        },
      },
      { $skip: skip },
      { $limit: limit },
      { $sort: { createdAt: -1 } },
    ]);

    const totalCategories = await Categories.countDocuments();

    return handleResponse(res, 200, true, "Categories fetched successfully", {
      categories,
      totalCategories,
      totalPages: Math.ceil(totalCategories / limit),
      currentPage: page,
    });
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching categories", {
      error: error.message,
    });
  }
};
/* ---------------- GET CATEGORY BY ID ---------------- */
export const getCategoryById = async (req, res) => {
  try {
    const { categoryId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      return handleResponse(res, 400, false, "Invalid category ID");
    }

    const category = await Categories.findById(categoryId);

    if (!category) {
      return handleResponse(res, 404, false, "Category not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Category fetched successfully",
      category
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching category", {
      error: error.message,
    });
  }
};
/* ---------------- GET CATEGORY BY SLUG ---------------- */
export const getCategoryBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (!slug) {
      return handleResponse(res, 400, false, "Slug is required");
    }

    const category = await Categories.findOne({ slug });

    if (!category) {
      return handleResponse(res, 404, false, "Category not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Category fetched successfully",
      category
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching category", {
      error: error.message,
    });
  }
};

/* ---------------- UPDATE CATEGORY ---------------- */
export const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { categoryName, slug, type, description } = req.body;

    const category = await Categories.findById(categoryId);
    if (!category) {
      return handleResponse(res, 404, false, "Category not found");
    }

    // Check duplicate name
    if (categoryName && categoryName !== category.categoryName) {
      const nameExists = await Categories.findOne({
        _id: { $ne: categoryId },
        categoryName: { $regex: `^${categoryName}$`, $options: "i" },
      });
      if (nameExists)
        return handleResponse(res, 400, false, "Category name already exists");
    }

    // Check duplicate slug
    if (slug && slug !== category.slug) {
      const slugExists = await Categories.findOne({
        _id: { $ne: categoryId },
        slug,
      });
      if (slugExists)
        return handleResponse(res, 400, false, "Slug already exists");
    }

    category.categoryName = categoryName ?? category.categoryName;
    category.slug = slug ?? category.slug;
    category.type = type ?? category.type;
    category.description = description ?? category.description;

    await category.save();

    return handleResponse(
      res,
      200,
      true,
      "Category updated successfully",
      category
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error updating category", {
      error: error.message,
    });
  }
};
/* ---------------- DELETE CATEGORY ---------------- */
export const deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const usedInProduct = await Products.findOne({ categoryId });
    if (usedInProduct) {
      return handleResponse(
        res,
        400,
        false,
        "Cannot delete category. It is used in products."
      );
    }

    const deleted = await Categories.findByIdAndDelete(categoryId);

    if (!deleted) {
      return handleResponse(res, 404, false, "Category not found");
    }

    return handleResponse(res, 200, true, "Category deleted successfully");
  } catch (error) {
    return handleResponse(res, 500, false, "Error deleting category", {
      error: error.message,
    });
  }
};
