import { Router } from "express";
import { deleteReview, listReviews, updateReview } from "../controllers/reviewController.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.get("/", listReviews);
router.put("/:id", protect, updateReview);
router.delete("/:id", protect, deleteReview);
export default router;
