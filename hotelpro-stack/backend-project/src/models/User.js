import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  fullName: { type: String, required: true },
  phone: String,
  position: String,
  branch: { type: String, default: "Kigali" },
  resetToken: String,
  resetTokenExp: Date,
}, { timestamps: true });
export default mongoose.model("User", UserSchema);
