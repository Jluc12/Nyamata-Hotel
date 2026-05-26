import HallBooking from "../models/HallBooking.js";
import { crudRouter } from "../utils/crud.js";
export default crudRouter(HallBooking, {
  beforeSave: (p) => {
    if (p.amountPaid != null && p.totalAmount != null) {
      p.paymentStatus = p.amountPaid >= p.totalAmount && p.totalAmount > 0 ? "Paid"
        : p.amountPaid > 0 ? "Partial" : "Pending";
    }
  },
});
