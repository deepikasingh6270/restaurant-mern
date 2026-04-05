// backend/routes/bookingRoutes.js
import express from "express";
import {
  createBooking,
  getAllBookings,
  getUserBooking,
  updateBookingStatus,
} from "../controllers/bookingController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const bookingRoutes = express.Router();

// User routes
bookingRoutes.post("/create", protect, createBooking);
bookingRoutes.get("/my-bookings", protect, getUserBooking);

// Admin routes
bookingRoutes.get("/bookings", adminOnly, getAllBookings);
bookingRoutes.put("/update-status/:id", adminOnly, updateBookingStatus);

export default bookingRoutes;