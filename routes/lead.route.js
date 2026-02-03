import { Router } from "express";
import {
  addLead,
  getAllLeads,
  getLeadById,
  updateLeadStatus,
  deleteLead,
} from "../controllers/lead.controller.js";

const router = Router();

router.post("/create", addLead);
router.get("/", getAllLeads);
router.get("/:id", getLeadById);
router.put("/:id/status", updateLeadStatus);
router.delete("/:id", deleteLead);

export default router;
