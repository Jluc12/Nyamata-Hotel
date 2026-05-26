import mongoose from "mongoose";
const RoomSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  roomNumber: { type: String, required: true },
  roomType: { type: String, required: true },
  pricePerNight: { type: Number, default: 0 },
  status: { type: String, enum: ["Available", "Occupied", "Maintenance"], default: "Available" },
}, { timestamps: true });
export default mongoose.model("Room", RoomSchema);
