import express from "express";
import { createBooking } from "../controllers/booking.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

// POST /api/v1/bookings
router.post("/", verifyJWT, createBooking);

export default router;
