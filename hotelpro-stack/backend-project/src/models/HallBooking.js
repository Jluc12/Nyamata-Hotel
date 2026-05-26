import mongoose from "mongoose";
const HallBookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  hallId: { type: mongoose.Schema.Types.ObjectId, ref: "Hall" },
  hallName: String,
  customerName: { type: String, required: true },
  customerPhone: String,
  bookingDate: { type: Date, required: true },
  durationDays: { type: Number, default: 1 },
  totalAmount: { type: Number, default: 0 },
  amountPaid: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ["Pending", "Partial", "Paid"], default: "Pending" },
  paymentDate: Date,
  receivedBy: String,
}, { timestamps: true });
export default mongoose.model("HallBooking", HallBookingSchema);
