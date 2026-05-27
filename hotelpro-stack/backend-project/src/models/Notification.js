import mongoose from "mongoose";
const NotificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true },
  message: String,
  type: { type: String, enum: ["booking", "order", "stock", "payroll", "system"], default: "system" },
  link: String,
  read: { type: Boolean, default: false },
}, { timestamps: true });
export default mongoose.model("Notification", NotificationSchema);
