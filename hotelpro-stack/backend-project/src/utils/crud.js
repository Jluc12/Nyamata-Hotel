// Generic per-user CRUD router for a Mongoose model.
import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

export function crudRouter(Model, { beforeSave } = {}) {
  const r = Router();
  r.use(requireAuth);

  r.get("/", async (req, res, next) => {
    try {
      const docs = await Model.find({ userId: req.userId }).sort({ createdAt: -1 });
      res.json(docs);
    } catch (e) { next(e); }
  });

  r.get("/:id", async (req, res, next) => {
    try {
      const doc = await Model.findOne({ _id: req.params.id, userId: req.userId });
      if (!doc) return res.status(404).json({ error: "Not found" });
      res.json(doc);
    } catch (e) { next(e); }
  });

  r.post("/", async (req, res, next) => {
    try {
      const payload = { ...req.body, userId: req.userId };
      if (beforeSave) await beforeSave(payload, req);
      const doc = await Model.create(payload);
      res.status(201).json(doc);
    } catch (e) { next(e); }
  });

  r.put("/:id", async (req, res, next) => {
    try {
      const payload = { ...req.body };
      delete payload.userId; delete payload._id;
      if (beforeSave) await beforeSave(payload, req);
      const doc = await Model.findOneAndUpdate(
        { _id: req.params.id, userId: req.userId },
        payload, { new: true }
      );
      if (!doc) return res.status(404).json({ error: "Not found" });
      res.json(doc);
    } catch (e) { next(e); }
  });

  r.delete("/:id", async (req, res, next) => {
    try {
      const doc = await Model.findOneAndDelete({ _id: req.params.id, userId: req.userId });
      if (!doc) return res.status(404).json({ error: "Not found" });
      res.json({ ok: true });
    } catch (e) { next(e); }
  });

  return r;
}
