import express from "express";
import {
  createLead,
  getLeads,
  updateLead,
  deleteLead,
  addNote,
  addPayment,
  addCall,
} from "../controllers/leadController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getLeads);
router.post("/", createLead);
router.put("/:id", updateLead);
router.delete("/:id", deleteLead);

router.post("/:id/note", addNote);
router.post("/:id/payment", addPayment);
router.post("/:id/call", addCall);

export default router;