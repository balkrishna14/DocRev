import jwt from "jsonwebtoken";
import User from "../models/User.js";
const tokenFor = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
// Never include password hashes in authentication or profile responses.
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});
export async function signup(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res
        .status(400)
        .json({
          success: false,
          message: "Name, email and password are required",
        });
    const user = await User.create({ name, email, password });
    res
      .status(201)
      .json({
        success: true,
        data: { user: publicUser(user), token: tokenFor(user) },
      });
  } catch (e) {
    next(e);
  }
}
export async function login(req, res, next) {
  try {
    const user = await User.findOne({
      email: req.body.email?.toLowerCase(),
    }).select("+password");
    if (!user || !(await user.comparePassword(req.body.password || "")))
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    res.json({
      success: true,
      data: { user: publicUser(user), token: tokenFor(user) },
    });
  } catch (e) {
    next(e);
  }
}
export function me(req, res) {
  res.json({ success: true, data: { user: publicUser(req.user) } });
}
