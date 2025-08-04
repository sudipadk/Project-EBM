
import express from "express";
import { 
    createBooking,
    getUserPastEvents,
    getUserCurrentEvents,
    checkBooking,
    cancelBooking,
    getEventBookingsForCompany,
    createCheckoutSession,
    confirmPaidBooking,
    ticketBooking
 } from "../controllers/booking.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

// POST /api/v1/bookings
router.post("/", verifyJWT, createBooking);
router.get("/past-events", verifyJWT, getUserPastEvents);
router.get("/current-events", verifyJWT, getUserCurrentEvents);
router.get('/bookings/:bookingId', verifyJWT, ticketBooking);


router.get("/check", verifyJWT, checkBooking);
router.post("/cancel", verifyJWT, cancelBooking);

router.get("/event/:eventId", verifyJWT, getEventBookingsForCompany);
router.post("/create-checkout-session", verifyJWT, createCheckoutSession);

router.post("/confirm-paid-booking", verifyJWT, confirmPaidBooking);


export default router;