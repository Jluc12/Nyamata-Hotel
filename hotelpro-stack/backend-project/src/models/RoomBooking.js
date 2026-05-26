import mongoose from "mongoose";
const RoomBookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
  roomNumber: String,
  guestName: { type: String, required: true },
  guestPhone: String,
  guestEmail: String,
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  nights: { type: Number, default: 1 },
  totalAmount: { type: Number, default: 0 },
  amountPaid: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ["Pending", "Partial", "Paid"], default: "Pending" },
  paymentDate: Date,
  receivedBy: String,
}, { timestamps: true });
export default mongoose.model("RoomBooking", RoomBookingSchema);
