import mongoose from "mongoose";
const doctorSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    initials: String,
    specialty: { type: String, required: true },
    experience: String,
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    location: String,
    distance: String,
    nextAvailability: String,
    languages: [String],
    verified: { type: Boolean, default: false },
    color: { type: String, default: "blue" },
    practice: String,
    bio: String,
    expertise: [String],
    education: [String],
    reviewSummary: String,
    slots: [String],
  },
  { timestamps: true },
);
export default mongoose.model("Doctor", doctorSchema);
