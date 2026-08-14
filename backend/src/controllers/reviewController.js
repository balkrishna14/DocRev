import Doctor from "../models/Doctor.js";
import Review from "../models/Review.js";
import mongoose from "mongoose";
import { addActivity, updateDoctorRating } from "./helpers.js";
export async function listReviews(req, res, next) {
  try {
    const reviews = await Review.find()
      .populate("doctorId", "name specialty slug")
      .populate("userId", "name")
      .sort({ createdAt: -1 });
    // Populate only the fields needed by public review cards and landing content.
    res.json({
      success: true,
      data: reviews.map((r) => ({
        ...r.toObject(),
        author: r.anonymous ? "Anonymous patient" : r.userId?.name || "Patient",
        initials: r.anonymous
          ? "AP"
          : (r.userId?.name || "P").split(" ").map((n) => n[0]).join(""),
      })),
    });
  } catch (e) {
    next(e);
  }
}
export async function createReview(req, res, next) {
  try {
    const value = req.params.doctorId;
    const doctor = await Doctor.findOne(
      mongoose.isValidObjectId(value)
        ? { $or: [{ _id: value }, { slug: value }] }
        : { slug: value },
    );
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    const { rating, text, title, anonymous, visitType, tags } = req.body;
    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !text?.trim())
      return res
        .status(400)
        .json({
          success: false,
          message: "Rating (1–5) and review text are required",
        });
    const review = await Review.create({
      doctorId: doctor._id,
      userId: req.user._id,
      rating,
      text,
      title,
      anonymous,
      visitType,
      tags,
    });
    // A new review affects both the doctor's aggregate rating and user dashboard activity.
    await updateDoctorRating(doctor._id);
    await addActivity(req.user, `You reviewed ${doctor.name}`);
    res.status(201).json({ success: true, data: review });
  } catch (e) {
    next(e);
  }
}
export async function updateReview(req, res, next) {
  try {
    const review = await Review.findById(req.params.id);
    if (!review)
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    if (
      String(review.userId) !== String(req.user._id) &&
      req.user.role !== "admin"
    )
      return res.status(403).json({ success: false, message: "Not allowed" });
    [
      "rating",
      "text",
      "title",
      "anonymous",
      "visitType",
      "tags",
      "moderated",
    ].forEach((k) => {
      if (req.body[k] !== undefined) review[k] = req.body[k];
    });
    if (review.rating < 1 || review.rating > 5 || !review.text.trim())
      return res
        .status(400)
        .json({ success: false, message: "Invalid review" });
    await review.save();
    await updateDoctorRating(review.doctorId);
    res.json({ success: true, data: review });
  } catch (e) {
    next(e);
  }
}
export async function deleteReview(req, res, next) {
  try {
    const review = await Review.findById(req.params.id);
    if (!review)
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    if (
      String(review.userId) !== String(req.user._id) &&
      req.user.role !== "admin"
    )
      return res.status(403).json({ success: false, message: "Not allowed" });
    await Review.deleteOne({ _id: review._id });
    await updateDoctorRating(review.doctorId);
    res.json({ success: true, data: null });
  } catch (e) {
    next(e);
  }
}
