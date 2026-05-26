import mongoose from "mongoose";
const SupplierSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  supplierName: { type: String, required: true },
  phone: String,
}, { timestamps: true });
export default mongoose.model("Supplier", SupplierSchema);
