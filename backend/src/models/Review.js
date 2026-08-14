import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema(
  {
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, required: true, trim: true, maxlength: 2000 },
    title: { type: String, default: "Patient review", trim: true },
    anonymous: { type: Boolean, default: false },
    visitType: { type: String, default: "Patient visit" },
    tags: [String],
    moderated: { type: Boolean, default: false },
  },
  { timestamps: true },
);
reviewSchema.index({ doctorId: 1, userId: 1 }, { unique: true });
export default mongoose.model("Review", reviewSchema);
