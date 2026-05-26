import RestaurantOrder from "../models/RestaurantOrder.js";
import { crudRouter } from "../utils/crud.js";
export default crudRouter(RestaurantOrder, {
  beforeSave: (p) => {
    if (Array.isArray(p.items)) {
      p.items = p.items.map((l) => ({ ...l, lineTotal: Number(l.qty || 0) * Number(l.unitPrice || 0) }));
      p.totalAmount = p.items.reduce((s, l) => s + Number(l.lineTotal || 0), 0);
    }
    if (p.amountPaid != null && p.totalAmount != null) {
      p.paymentStatus = p.amountPaid >= p.totalAmount && p.totalAmount > 0 ? "Paid"
        : p.amountPaid > 0 ? "Partial" : "Pending";
    }
  },
});
