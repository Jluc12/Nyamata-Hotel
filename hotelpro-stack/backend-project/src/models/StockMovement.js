import mongoose from "mongoose";
const StockMovementSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  itemId: { type: mongoose.Schema.Types.ObjectId, ref: "InventoryItem", required: true },
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier" },
  movementType: { type: String, enum: ["IN", "OUT"], required: true },
  quantity: { type: Number, required: true },
  movementDate: { type: Date, default: Date.now },
  note: String,
}, { timestamps: true });
export default mongoose.model("StockMovement", StockMovementSchema);
