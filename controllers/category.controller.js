import mongoose from "mongoose";
import { Categories } from "../models/category.model.js";
import { handleResponse } from "../utils/handleResponse.js";
import { Products } from "../models/product.model.js";

// Create a Product Category
export const createCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;

    if (!categoryName || !description) {
      return handleResponse(
        res,
        400,
        false,
        "Category name and description are required"
      );
    }

    // Check for duplicate category name (case-insensitive)
    const existingCategory = await Categories.findOne({
      categoryName: { $regex: `^${categoryName}$`, $options: "i" },
    });
    if (existingCategory) {
      return handleResponse(
        res,
        400,
        false,
        "A category with this name already exists"
      );
    }

    const newCategory = new Categories({
      categoryName,
      description,
    });
    await newCategory.save();

    return handleResponse(
      res,
      201,
      true,
      "Product category created successfully",
      newCategory
    );
  } catch (error) {
    console.error("Error creating category:", error);
    return handleResponse(res, 500, false, "Error creating category", {
      error: error.message,
    });
  }
};
// Get All Product Categories
export const getAllCategories = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    // Aggregation pipeline to fetch categories and count associated products
    const categoriesWithProductCount = await Categories.aggregate([
      {
        $lookup: {
          from: "products", // The collection name for Products (usually lowercase and plural)
          localField: "_id",
          foreignField: "categoryId",
          as: "products",
        },
      },
      {
        $addFields: {
          productCount: { $size: "$products" }, // Add a new field productCount
        },
      },
      {
        $project: {
          products: 0, // Exclude the actual products array if not needed in the final response
        },
      },
      {
        $skip: skip,
      },
      {
        $limit: limit,
      },
    ]);

    // Get the total count of categories (without pagination or product count for total calculation)
    const totalCategories = await Categories.countDocuments();
    const totalPages = Math.ceil(totalCategories / limit);

    return handleResponse(
      res,
      200,
      true,
      "Product categories fetched successfully",
      {
        categories: categoriesWithProductCount, // Now includes productCount
        totalCategories,
        totalPages,
        currentPage: page,
        limit,
      }
    );
  } catch (error) {
    console.log("Error while fetching product categories:", error);
    return handleResponse(
      res,
      500,
      false,
      "Error while fetching product categories",
      {
        error: error.message,
      }
    );
  }
};
// Get a Product Category by ID
export const getCategoryById = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!categoryId) {
      return handleResponse(res, 400, false, "Category ID is required");
    }
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      return handleResponse(res, 400, false, "Invalid category ID format");
    }

    // convert categoryId to ObjectId
    const ObjectId = new mongoose.Types.ObjectId(categoryId);
    // Find product category by ID
    const category = await Categories.findById(ObjectId);

    if (!category) {
      return handleResponse(res, 404, false, "Product category not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Product category fetched successfully",
      category
    );
  } catch (error) {
    console.log("Error while fetching product category by ID:", error);
    return handleResponse(
      res,
      500,
      false,
      "Error while fetching product category by ID",
      {
        error: error.message,
      }
    );
  }
};
// Update a Product Category
export const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { categoryName, description } = req.body;

    const category = await Categories.findById(categoryId);
    if (!category) return handleResponse(res, 404, false, "Category not found");

    // Check for duplicate category name
    if (categoryName) {
      const existingCategory = await Categories.findOne({
        _id: { $ne: categoryId },
        categoryName: { $regex: `^${categoryName}$`, $options: "i" },
      });
      if (existingCategory)
        return handleResponse(
          res,
          400,
          false,
          "A category with this name already exists"
        );
      category.categoryName = categoryName;
    }
    category.description = description || category.description;
    await category.save();

    return handleResponse(
      res,
      200,
      true,
      "Product category updated successfully",
      category
    );
  } catch (error) {
    console.error("Error updating category:", error);
    return handleResponse(res, 500, false, "Error updating category", {
      error: error.message,
    });
  }
};
// Delete a Product Category
export const deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    //check if categoryId is used in any product
    const product = await Products.findOne({
      categoryId: categoryId,
    });
    if (product) {
      return handleResponse(
        res,
        400,
        false,
        "Cannot delete category, it is used in a product"
      );
    }
    // Find and delete the product category
    const deletedCategory = await Categories.findOneAndDelete({
      _id: categoryId,
    });

    if (!deletedCategory) {
      return handleResponse(res, 404, false, "Product category not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Product category deleted successfully"
    );
  } catch (error) {
    console.log("Error while deleting product category:", error);
    return handleResponse(
      res,
      500,
      false,
      "Error while deleting product category",
      {
        error: error.message,
      }
    );
  }
};
