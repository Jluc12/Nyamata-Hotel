import mongoose from "mongoose";
const EmployeeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  fullName: { type: String, required: true },
  position: String,
  phone: String,
  basicSalary: { type: Number, default: 0 },
}, { timestamps: true });
export default mongoose.model("Employee", EmployeeSchema);
