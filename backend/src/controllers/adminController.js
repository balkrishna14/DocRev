import Doctor from "../models/Doctor.js";
import Review from "../models/Review.js";
import User from "../models/User.js";
import { updateDoctorRating } from "./helpers.js";

export async function statistics(req, res, next) {
  try {
    // Count collections in parallel so admin metrics reflect the current database state.
    const [doctors, reviews, users, unverified, unmoderated] = await Promise.all([
      Doctor.countDocuments(),
      Review.countDocuments(),
      User.countDocuments(),
      Doctor.countDocuments({ verified: false }),
      Review.countDocuments({ moderated: false }),
    ]);
    const recentReviews = await Review.find({ moderated: false })
      .populate("doctorId", "name")
      .populate("userId", "name")
      .sort({ createdAt: -1 })
      .limit(10);
    const pendingDoctors = await Doctor.find({ verified: false }).limit(10);
    res.json({
      success: true,
      data: {
        metrics: { doctors, reviews, users, unverified, unmoderated },
        pendingDoctors,
        recentReviews,
      },
    });
  } catch (e) {
    next(e);
  }
}

export async function verifyDoctor(req, res, next) {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { verified: true },
      { new: true },
    );
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    res.json({ success: true, data: doctor });
  } catch (e) {
    next(e);
  }
}

export async function moderateReview(req, res, next) {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { moderated: true },
      { new: true },
    );
    if (!review)
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    res.json({ success: true, data: review });
  } catch (e) {
    next(e);
  }
}

export async function deleteAdminReview(req, res, next) {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review)
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    await updateDoctorRating(review.doctorId);
    res.json({ success: true, data: null });
  } catch (e) {
    next(e);
  }
}
