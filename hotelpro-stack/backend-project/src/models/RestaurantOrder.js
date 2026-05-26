import mongoose from "mongoose";
const LineSchema = new mongoose.Schema({
  itemId: String, itemName: String, qty: Number, unitPrice: Number, lineTotal: Number,
}, { _id: false });
const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  customerName: String,
  items: { type: [LineSchema], default: [] },
  orderDate: { type: Date, default: Date.now },
  totalAmount: { type: Number, default: 0 },
  amountPaid: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ["Pending", "Partial", "Paid"], default: "Pending" },
  paymentDate: Date,
}, { timestamps: true });
export default mongoose.model("RestaurantOrder", OrderSchema);
