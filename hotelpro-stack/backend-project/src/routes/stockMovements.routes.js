import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import StockMovement from "../models/StockMovement.js";
import InventoryItem from "../models/InventoryItem.js";

const r = Router();
r.use(requireAuth);

r.get("/", async (req, res, next) => {
  try {
    const docs = await StockMovement.find({ userId: req.userId })
      .populate("itemId", "itemName").populate("supplierId", "supplierName")
      .sort({ createdAt: -1 });
    res.json(docs);
  } catch (e) { next(e); }
});

r.post("/", async (req, res, next) => {
  try {
    const { itemId, movementType, quantity } = req.body;
    if (!itemId || !movementType || !quantity) return res.status(400).json({ error: "itemId, movementType, quantity required" });
    const item = await InventoryItem.findOne({ _id: itemId, userId: req.userId });
    if (!item) return res.status(404).json({ error: "Inventory item not found" });
    const delta = movementType === "IN" ? Number(quantity) : -Number(quantity);
    item.quantityInStock = Number(item.quantityInStock || 0) + delta;
    await item.save();
    const doc = await StockMovement.create({ ...req.body, userId: req.userId });
    res.status(201).json(doc);
  } catch (e) { next(e); }
});

r.delete("/:id", async (req, res, next) => {
  try {
    const m = await StockMovement.findOne({ _id: req.params.id, userId: req.userId });
    if (!m) return res.status(404).json({ error: "Not found" });
    const item = await InventoryItem.findOne({ _id: m.itemId, userId: req.userId });
    if (item) {
      const revert = m.movementType === "IN" ? -m.quantity : m.quantity;
      item.quantityInStock = Number(item.quantityInStock || 0) + revert;
      await item.save();
    }
    await m.deleteOne();
    res.json({ ok: true });
  } catch (e) { next(e); }
});

export default r;
