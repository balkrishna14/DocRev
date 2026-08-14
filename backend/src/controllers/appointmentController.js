import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import { addActivity, byIdOrSlug } from "./helpers.js";
export async function createAppointment(req, res, next) {
  try {
    // Accept the public slug from the UI while storing the canonical ObjectId.
    const doctor = await Doctor.findOne(byIdOrSlug(req.body.doctorId));
    if (!doctor || !req.body.date || !req.body.time)
      return res
        .status(400)
        .json({
          success: false,
          message: "Doctor, date and time are required",
        });
    const appointment = await Appointment.create({
      userId: req.user._id,
      doctorId: doctor._id,
      date: req.body.date,
      time: req.body.time,
      location: req.body.location || doctor.practice,
    });
    await addActivity(req.user, `You booked a visit with ${doctor.name}`);
    res
      .status(201)
      .json({ success: true, data: await appointment.populate("doctorId") });
  } catch (e) {
    next(e);
  }
}
export async function listAppointments(req, res, next) {
  try {
    res.json({
      success: true,
      data: await Appointment.find({ userId: req.user._id })
        .populate("doctorId")
        .sort({ createdAt: -1 }),
    });
  } catch (e) {
    next(e);
  }
}
export async function deleteAppointment(req, res, next) {
  try {
    const appointment = await Appointment.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!appointment)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });
    res.json({ success: true, data: null });
  } catch (e) {
    next(e);
  }
}
