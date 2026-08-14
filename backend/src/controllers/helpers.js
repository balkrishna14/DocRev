import mongoose from "mongoose";
import Doctor from "../models/Doctor.js";
import Review from "../models/Review.js";

export const byIdOrSlug = (value) =>
  mongoose.isValidObjectId(value)
    ? { $or: [{ _id: value }, { slug: value }] }
    : { slug: value };

export async function updateDoctorRating(doctorId) {
  // Keep denormalized listing fields in sync after any review mutation.
  const targetId = mongoose.isValidObjectId(doctorId)
    ? new mongoose.Types.ObjectId(doctorId)
    : doctorId;

  const [stats] = await Review.aggregate([
    { $match: { doctorId: targetId } },
    { $group: { _id: null, rating: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);
  await Doctor.findByIdAndUpdate(targetId, {
    rating: stats ? Math.round(stats.rating * 10) / 10 : 0,
    reviewCount: stats?.count || 0,
  });
}
export const addActivity = (user, message) => {
  // Activity is intentionally bounded to keep each user document small.
  user.activity.unshift({ message });
  user.activity = user.activity.slice(0, 10);
  return user.save();
};
