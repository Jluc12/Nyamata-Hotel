import "dotenv/config";
import express from "express";
import cors from "cors";
import compression from "compression";
import morgan from "morgan";
import { connectDB } from "./src/config/db.js";

import authRoutes from "./src/routes/auth.routes.js";
import profileRoutes from "./src/routes/profile.routes.js";
import roomRoutes from "./src/routes/rooms.routes.js";
import roomBookingRoutes from "./src/routes/roomBookings.routes.js";
import menuRoutes from "./src/routes/menu.routes.js";
import orderRoutes from "./src/routes/orders.routes.js";
import hallRoutes from "./src/routes/halls.routes.js";
import hallBookingRoutes from "./src/routes/hallBookings.routes.js";
import supplierRoutes from "./src/routes/suppliers.routes.js";
import inventoryRoutes from "./src/routes/inventory.routes.js";
import stockMovementRoutes from "./src/routes/stockMovements.routes.js";
import employeeRoutes from "./src/routes/employees.routes.js";
import payrollRoutes from "./src/routes/payrolls.routes.js";
import dashboardRoutes from "./src/routes/dashboard.routes.js";
import notificationRoutes from "./src/routes/notifications.routes.js";

const app = express();

app.use(compression());
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(",") || "*", credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/", (_req, res) => res.json({ ok: true, name: "HotelPro API" }));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/room-bookings", roomBookingRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/halls", hallRoutes);
app.use("/api/hall-bookings", hallBookingRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/stock-movements", stockMovementRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/payrolls", payrollRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/notifications", notificationRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGODB_URI).then(() => {
  app.listen(PORT, () => console.log(`HotelPro API on http://localhost:${PORT}`));
});
