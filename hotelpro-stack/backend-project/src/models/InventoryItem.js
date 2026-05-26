import mongoose from "mongoose";
const InventoryItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  itemName: { type: String, required: true },
  category: { type: String, default: "General" },
  unitPrice: { type: Number, default: 0 },
  quantityInStock: { type: Number, default: 0 },
  reorderLevel: { type: Number, default: 5 },
}, { timestamps: true });
export default mongoose.model("InventoryItem", InventoryItemSchema);
