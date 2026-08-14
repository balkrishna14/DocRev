import Doctor from "../models/Doctor.js";
import { addActivity, byIdOrSlug } from "./helpers.js";

export async function savedDoctors(req, res) {
  await req.user.populate("savedDoctors");
  res.json({ success: true, data: req.user.savedDoctors });
}

export async function saveDoctor(req, res, next) {
  try {
    const doctor = await Doctor.findOne(byIdOrSlug(req.params.doctorId));
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    if (
      !req.user.savedDoctors.some((id) => String(id) === String(doctor._id))
    ) {
      // Prevent duplicate saved-doctor relationships for the same user.
      req.user.savedDoctors.push(doctor._id);
      await addActivity(req.user, `You saved ${doctor.name}`);
    }
    await req.user.save();
    await req.user.populate("savedDoctors");
    res.json({ success: true, data: req.user.savedDoctors });
  } catch (e) {
    next(e);
  }
}

export async function unsaveDoctor(req, res, next) {
  try {
    const doctor = await Doctor.findOne(byIdOrSlug(req.params.doctorId));
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    req.user.savedDoctors = req.user.savedDoctors.filter(
      (id) => String(id) !== String(doctor._id),
    );
    await req.user.save();
    await req.user.populate("savedDoctors");
    res.json({ success: true, data: req.user.savedDoctors });
  } catch (e) {
    next(e);
  }
}
