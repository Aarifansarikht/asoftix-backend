import { Router } from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  getCategoryBySlug,
} from "../controllers/category.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/create").post(authMiddleware, createCategory);
router.route("/getAllCategories").get(getAllCategories);
router.route("/getCategoryById/:categoryId").get(getCategoryById);
router.route("/getCategoryBySlug/:slug").get(getCategoryBySlug);
router.route("/updateCategory/:categoryId").put(authMiddleware, updateCategory);
router
  .route("/deleteCategory/:categoryId")
  .delete(authMiddleware, deleteCategory);

export default router;
