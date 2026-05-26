import { Router } from "express";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.use(requireAuth);

r.get("/", async (req, res, next) => {
  try {
    const u = await User.findById(req.userId).select("-passwordHash -resetToken -resetTokenExp");
    res.json(u);
  } catch (e) { next(e); }
});

r.put("/", async (req, res, next) => {
  try {
    const { fullName, phone, position, branch } = req.body;
    const u = await User.findByIdAndUpdate(req.userId,
      { $set: { fullName, phone, position, branch } },
      { new: true }
    ).select("-passwordHash -resetToken -resetTokenExp");
    res.json(u);
  } catch (e) { next(e); }
});

export default r;
