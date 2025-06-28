import express from "express";
import { 
    createBooking,
    getUserPastEvents,
    getUserCurrentEvents
 } from "../controllers/booking.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

// POST /api/v1/bookings
router.post("/", verifyJWT, createBooking);
router.get("/past-events", verifyJWT, getUserPastEvents);
router.get("/current-events", verifyJWT, getUserCurrentEvents);


export default router;