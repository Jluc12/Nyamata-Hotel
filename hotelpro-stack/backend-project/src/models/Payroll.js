import mongoose from "mongoose";
const PayrollSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  payMonth: { type: String, required: true }, // e.g. "2026-05"
  basicSalary: { type: Number, default: 0 },
  allowance: { type: Number, default: 0 },
  deduction: { type: Number, default: 0 },
  totalSalary: { type: Number, default: 0 },
  paymentDate: Date,
}, { timestamps: true });
export default mongoose.model("Payroll", PayrollSchema);
