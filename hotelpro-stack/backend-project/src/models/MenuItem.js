import mongoose from "mongoose";
const MenuItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  itemCode: { type: String, required: true },
  itemName: { type: String, required: true },
  category: { type: String, default: "Food" },
  unitPrice: { type: Number, default: 0 },
}, { timestamps: true });
export default mongoose.model("MenuItem", MenuItemSchema);
