import { Router } from "express";
import {
  getDoctor,
  getReviews,
  listDoctors,
  updateDoctor,
} from "../controllers/doctorController.js";
import { createReview } from "../controllers/reviewController.js";
import { adminOnly, protect } from "../middleware/auth.js";
const router = Router();
router.get("/", listDoctors);
router.get("/:id/reviews", getReviews);
router.post("/:doctorId/reviews", protect, createReview);
router.get("/:id", getDoctor);
router.put("/:id", protect, adminOnly, updateDoctor);
export default router;
