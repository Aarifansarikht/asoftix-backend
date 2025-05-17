import { Router } from "express";
import {
  adminLogin,
  adminLogout,
  registerAdmin,
  updateAdminPassword,
} from "../controllers/admin.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/login").post(adminLogin);
router.route("/registerAdmin").post(registerAdmin);
router.route("/logout").post(authMiddleware, adminLogout);
router.route("/updatePassword").put(authMiddleware, updateAdminPassword);

export default router;
