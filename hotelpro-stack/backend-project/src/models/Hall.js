import mongoose from "mongoose";
const HallSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  hallName: { type: String, required: true },
  capacity: { type: Number, default: 0 },
  pricePerDay: { type: Number, default: 0 },
  status: { type: String, enum: ["Available", "Booked", "Maintenance"], default: "Available" },
}, { timestamps: true });
export default mongoose.model("Hall", HallSchema);
