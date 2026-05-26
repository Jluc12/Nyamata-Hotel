import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
const sign = (u) => jwt.sign({ sub: u._id.toString() }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || "7d" });
const safe = (u) => ({ id: u._id, email: u.email, fullName: u.fullName, phone: u.phone, position: u.position, branch: u.branch });

r.post("/register", async (req, res, next) => {
  try {
    const { email, password, fullName, phone, position, branch } = req.body;
    if (!email || !password || !fullName) return res.status(400).json({ error: "Email, password and full name required" });
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ error: "Email already registered" });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash, fullName, phone, position, branch });
    res.status(201).json({ token: sign(user), user: safe(user) });
  } catch (e) { next(e); }
});

r.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    res.json({ token: sign(user), user: safe(user) });
  } catch (e) { next(e); }
});

r.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: "Not found" });
    res.json({ user: safe(user) });
  } catch (e) { next(e); }
});

r.post("/forgot-password", async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user) return res.json({ ok: true }); // do not leak
    const token = crypto.randomBytes(24).toString("hex");
    user.resetToken = token;
    user.resetTokenExp = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();
    // In production: email the link. For local dev we return it so user can copy.
    res.json({ ok: true, resetToken: token, message: "Use this token on the reset page (dev mode)." });
  } catch (e) { next(e); }
});

r.post("/reset-password", async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const user = await User.findOne({ resetToken: token, resetTokenExp: { $gt: new Date() } });
    if (!user) return res.status(400).json({ error: "Invalid or expired token" });
    user.passwordHash = await bcrypt.hash(password, 10);
    user.resetToken = undefined; user.resetTokenExp = undefined;
    await user.save();
    res.json({ ok: true });
  } catch (e) { next(e); }
});

export default r;
