import { Router } from "express";
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
} from "../controllers/blog.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/create").post(authMiddleware, createBlog);
router.route("/getAllBlogs").get(getAllBlogs);
router.route("/getBlogById/:blogId").get(getBlogById);
router.route("/updateBlog/:blogId").put(authMiddleware, updateBlog);
router.route("/deleteBlog/:blogId").delete(authMiddleware, deleteBlog);

export default router;
