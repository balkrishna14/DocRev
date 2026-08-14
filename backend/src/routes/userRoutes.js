import { Router } from "express";
import {
  savedDoctors,
  saveDoctor,
  unsaveDoctor,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.use(protect);
router.get("/saved-doctors", savedDoctors);
router.post("/saved-doctors/:doctorId", saveDoctor);
router.delete("/saved-doctors/:doctorId", unsaveDoctor);
export default router;
