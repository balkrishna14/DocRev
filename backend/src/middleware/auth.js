import jwt from "jsonwebtoken";
import User from "../models/User.js";
export async function protect(req, res, next) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) throw new Error();
    // Resolve the token subject to a live user so deleted accounts cannot authenticate.
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
    if (!req.user) throw new Error();
    next();
  } catch {
    res
      .status(401)
      .json({ success: false, message: "Authentication required" });
  }
}
export function adminOnly(req, res, next) {
  if (req.user?.role !== "admin")
    return res
      .status(403)
      .json({ success: false, message: "Admin access required" });
  next();
}
