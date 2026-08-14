import { Router } from "express";
import {
  deleteAdminReview,
  moderateReview,
  statistics,
  verifyDoctor,
} from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect, adminOnly);
router.get("/statistics", statistics);
router.put("/doctors/:id/verify", verifyDoctor);
router.put("/reviews/:id/moderate", moderateReview);
router.delete("/reviews/:id", deleteAdminReview);

export default router;
