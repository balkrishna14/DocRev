import Doctor from "../models/Doctor.js";
import Review from "../models/Review.js";
import mongoose from "mongoose";
// Public routes accept either MongoDB IDs or stable, human-readable slugs.
const byIdOrSlug = (value) =>
  mongoose.isValidObjectId(value)
    ? { $or: [{ _id: value }, { slug: value }] }
    : { slug: value };
export async function listDoctors(req, res, next) {
  try {
    const { search, specialty, minRating, sort = "recommended" } = req.query;
    const filter = {};
    if (search)
      filter.$or = [
        { name: new RegExp(search, "i") },
        { specialty: new RegExp(search, "i") },
      ];
    if (specialty) filter.specialty = new RegExp(`^${specialty}$`, "i");
    if (minRating) filter.rating = { $gte: Number(minRating) };
    const sortBy =
      sort === "rating"
        ? { rating: -1 }
        : sort === "distance"
          ? { distance: 1 }
          : { verified: -1, rating: -1 };
    res.json({ success: true, data: await Doctor.find(filter).sort(sortBy) });
  } catch (e) {
    next(e);
  }
}
export async function getDoctor(req, res, next) {
  try {
    const doctor = await Doctor.findOne(byIdOrSlug(req.params.id));
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    res.json({ success: true, data: doctor });
  } catch (e) {
    next(e);
  }
}
export async function getReviews(req, res, next) {
  try {
    const doctor = await Doctor.findOne(byIdOrSlug(req.params.id));
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    const reviews = await Review.find({ doctorId: doctor._id })
      .populate("userId", "name")
      .sort({ createdAt: -1 });
    // Return display-safe author information without exposing user account fields.
    res.json({
      success: true,
      data: reviews.map((r) => ({
        ...r.toObject(),
        author: r.anonymous ? "Anonymous patient" : r.userId?.name || "Patient",
        initials: r.anonymous
          ? "AP"
          : (r.userId?.name || "P")
              .split(" ")
              .map((n) => n[0])
              .join(""),
      })),
    });
  } catch (e) {
    next(e);
  }
}
export async function updateDoctor(req, res, next) {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doctor)
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    res.json({ success: true, data: doctor });
  } catch (e) {
    next(e);
  }
}
