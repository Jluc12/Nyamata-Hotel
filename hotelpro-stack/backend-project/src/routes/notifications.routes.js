import { Router } from "express";
import Notification from "../models/Notification.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();

r.get("/", requireAuth, async (req, res, next) => {
  try {
    const notifications = await Notification.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(20);
    const unread = await Notification.countDocuments({ userId: req.userId, read: false });
    res.json({ notifications, unread });
  } catch (e) { next(e); }
});

r.put("/read-all", requireAuth, async (req, res, next) => {
  try {
    await Notification.updateMany({ userId: req.userId, read: false }, { read: true });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

r.put("/:id/read", requireAuth, async (req, res, next) => {
  try {
    await Notification.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, { read: true });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

export default r;
