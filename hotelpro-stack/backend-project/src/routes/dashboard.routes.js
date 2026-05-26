import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import Room from "../models/Room.js";
import RoomBooking from "../models/RoomBooking.js";
import RestaurantOrder from "../models/RestaurantOrder.js";
import HallBooking from "../models/HallBooking.js";
import InventoryItem from "../models/InventoryItem.js";
import Employee from "../models/Employee.js";

const r = Router();
r.use(requireAuth);

r.get("/", async (req, res, next) => {
  try {
    const u = req.userId;
    const [rooms, occupied, bookings, orders, hallBookings, inv, employees] = await Promise.all([
      Room.countDocuments({ userId: u }),
      Room.countDocuments({ userId: u, status: "Occupied" }),
      RoomBooking.find({ userId: u }),
      RestaurantOrder.find({ userId: u }),
      HallBooking.find({ userId: u }),
      InventoryItem.find({ userId: u }),
      Employee.countDocuments({ userId: u }),
    ]);
    const sum = (arr, k) => arr.reduce((s, x) => s + Number(x[k] || 0), 0);
    const lowStock = inv.filter((i) => Number(i.quantityInStock) <= Number(i.reorderLevel)).length;
    res.json({
      rooms: { total: rooms, occupied, available: rooms - occupied },
      roomBookings: { count: bookings.length, revenue: sum(bookings, "amountPaid"), pending: sum(bookings, "totalAmount") - sum(bookings, "amountPaid") },
      restaurant: { count: orders.length, revenue: sum(orders, "amountPaid") },
      conference: { count: hallBookings.length, revenue: sum(hallBookings, "amountPaid") },
      inventory: { items: inv.length, lowStock },
      employees,
      totalRevenue: sum(bookings, "amountPaid") + sum(orders, "amountPaid") + sum(hallBookings, "amountPaid"),
    });
  } catch (e) { next(e); }
});

export default r;
