import { Router } from "express";
import {
  createAppointment,
  deleteAppointment,
  listAppointments,
} from "../controllers/appointmentController.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.use(protect);
router.route("/").get(listAppointments).post(createAppointment);
router.delete("/:id", deleteAppointment);
export default router;
