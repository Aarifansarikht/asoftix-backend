import mongoose from "mongoose";
import { Products } from "../models/product.model.js";
import { handleResponse } from "../utils/handleResponse.js";

// add product
export const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      categoryId,
      image,
      flavour,
      dosage,
      composition,
      packaging,
      indicationUses,
    } = req.body;

    if (
      !name ||
      !description ||
      !price ||
      !categoryId ||
      !image ||
      !flavour ||
      !dosage ||
      !composition ||
      !packaging ||
      !indicationUses
    ) {
      return handleResponse(res, 400, false, "All fields are required");
    }

    const newProduct = new Products({
      name,
      description,
      price,
      categoryId,
      image,
      flavour,
      dosage,
      composition,
      packaging,
      indicationUses,
    });
    await newProduct.save();

    return handleResponse(
      res,
      201,
      true,
      "Product added successfully",
      newProduct
    );
  } catch (error) {
    console.error("Error adding product:", error);
    return handleResponse(res, 500, false, "Error adding product", {
      error: error.message,
    });
  }
};
// get all products
export const getAllProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const products = await Products.find()
      .populate("categoryId", "categoryName description")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    const totalProducts = await Products.countDocuments();
    const totalPages = Math.ceil(totalProducts / limit);
    return handleResponse(res, 200, true, "Products retrieved successfully", {
      products,
      totalProducts,
      currentPage:page,
      totalPages,
    });
  } catch (error) {
    console.error("Error retrieving products:", error);
    return handleResponse(res, 500, false, "Error retrieving products", {
      error: error.message,
    });
  }
};
// get product by id
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return handleResponse(res, 400, false, "Category ID is required");
    }
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return handleResponse(res, 400, false, "Invalid category ID format");
    }

    // convert id to ObjectId
    const ObjectId = new mongoose.Types.ObjectId(id);
    const product = await Products.findById(ObjectId).populate("categoryId");
    if (!product) {
      return handleResponse(res, 404, false, "Product not found");
    }
    return handleResponse(
      res,
      200,
      true,
      "Product retrieved successfully",
      product
    );
  } catch (error) {
    console.error("Error retrieving product:", error);
    return handleResponse(res, 500, false, "Error retrieving product", {
      error: error.message,
    });
  }
};
// update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      price,
      categoryId,
      image,
      flavour,
      dosage,
      composition,
      packaging,
      indicationUses,
    } = req.body;

    const updatedProduct = await Products.findByIdAndUpdate(
      id,
      {
        name,
        description,
        price,
        categoryId,
        image,
        flavour,
        dosage,
        composition,
        packaging,
        indicationUses,
      },
      { new: true }
    );

    if (!updatedProduct) {
      return handleResponse(res, 404, false, "Product not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Product updated successfully",
      updatedProduct
    );
  } catch (error) {
    console.error("Error updating product:", error);
    return handleResponse(res, 500, false, "Error updating product", {
      error: error.message,
    });
  }
};
// delete product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Products.findByIdAndDelete(id);
    if (!deletedProduct) {
      return handleResponse(res, 404, false, "Product not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Product deleted successfully",
      deletedProduct
    );
  } catch (error) {
    console.error("Error deleting product:", error);
    return handleResponse(res, 500, false, "Error deleting product", {
      error: error.message,
    });
  }
};
// get product by category with pagination
export const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const products = await Products.find({ categoryId })
      .populate("categoryId", "categoryName description")
      .skip(skip)
      .limit(limit);
    if (!products || products.length === 0) {
      return handleResponse(
        res,
        404,
        false,
        "No products found in this category"
      );
    }

    const totalProducts = await Products.countDocuments({ categoryId });
    const totalPages = Math.ceil(totalProducts / limit);

    return handleResponse(res, 200, true, "Products retrieved successfully", {
      products,
      totalProducts,
      totalPages,
      currentPage: page,
      limit,
    });
  } catch (error) {
    console.error("Error retrieving products by category:", error);
    return handleResponse(
      res,
      500,
      false,
      "Error retrieving products by category",
      {
        error: error.message,
      }
    );
  }
};
