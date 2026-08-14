import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    savedDoctors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Doctor" }],
    activity: [
      { message: String, createdAt: { type: Date, default: Date.now } },
    ],
  },
  { timestamps: true },
);
userSchema.pre("save", async function hashPassword() {
  if (!this.isModified("password")) return;
  // Password hashes are generated only when a password is created or changed.
  this.password = await bcrypt.hash(this.password, 10);
});
userSchema.methods.comparePassword = function comparePassword(password) {
  return bcrypt.compare(password, this.password);
};
export default mongoose.model("User", userSchema);
