import RoomBooking from "../models/RoomBooking.js";
import { crudRouter } from "../utils/crud.js";
export default crudRouter(RoomBooking, {
  beforeSave: (p) => {
    if (p.checkIn && p.checkOut) {
      const ms = new Date(p.checkOut) - new Date(p.checkIn);
      p.nights = Math.max(1, Math.round(ms / 86400000));
    }
    if (p.amountPaid != null && p.totalAmount != null) {
      p.paymentStatus = p.amountPaid >= p.totalAmount && p.totalAmount > 0 ? "Paid"
        : p.amountPaid > 0 ? "Partial" : "Pending";
    }
  },
});
