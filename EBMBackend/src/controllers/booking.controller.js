import { Booking } from "../models/booking.models.js";
import Event from "../models/event.models.js";


import Stripe from "stripe";
import dotenv from "dotenv";
dotenv.config();



import { ApiError } from "../utils/ApiErrorHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


export const createBooking = asyncHandler(async (req, res) => {
  const { eventId, phone } = req.body;

  const user = req.account; // from verifyJWT middleware

  if (!eventId) {
    throw new ApiError(400, "Event ID is required.");
  }

  // Prevent duplicate booking
  const alreadyBooked = await Booking.findOne({
    eventId,
    userId: user._id,
  });

  if (alreadyBooked) {
    throw new ApiError(409, "You have already booked this event.");
  }

  const booking = await Booking.create({
    eventId,
    userId: user._id,
    name: user.name,
    email: user.email,
    phone,
  });

  res.status(201).json(new ApiResponse(201, booking, "Booking successful"));
});


// GET: Fetch all past events booked by a user
export const getUserPastEvents = asyncHandler(async (req, res) => {
  const user = req.account; // From verifyJWT middleware

  const pastBookings = await Booking.find({
    userId: user._id,
    status: "confirmed",
  })
    .populate({
      path: "eventId",
      match: { endDate: { $lt: new Date() } },
    })
    .sort({ bookingDate: -1 });

  // Filter out bookings where event didn't match the date filter
  const pastEvents = pastBookings
    .filter((b) => b.eventId)
    .map((b) => ({
      event: b.eventId,
      bookedAt: b.bookingDate,
    }));

  res.status(200).json(new ApiResponse(200, pastEvents, "Past events fetched successfully"));
});


export const getUserCurrentEvents = asyncHandler(async (req, res) => {
  const user = req.account; // from verifyJWT middleware

  const currentBookings = await Booking.find({
    userId: user._id,
    status: "confirmed",
  })
    .populate({
      path: "eventId",
      match: { endDate: { $gte: new Date() } }, // event still ongoing or upcoming
    })
    .sort({ bookingDate: -1 });

  // Filter out bookings where event didn't match the filter
  const currentEvents = currentBookings
    .filter((b) => b.eventId)
    .map((b) => ({
      event: b.eventId,
      bookedAt: b.bookingDate,
    }));

  res.status(200).json({
    statusCode: 200,
    success: true,
    data: currentEvents,
    message: "Current booked events fetched successfully",
  });
});

export const getEventBookingsForCompany = asyncHandler(async (req, res) => {
  const { eventId } = req.params;
  const company = req.account; // from JWT

  const event = await Event.findById(eventId);
  if (!event) throw new ApiError(404, "Event not found.");

  if (event.createdBy.toString() !== company._id.toString()) {
    throw new ApiError(403, "You are not authorized to view bookings for this event.");
  }

  const bookings = await Booking.find({ eventId }).populate("userId", "name email phone profileImg");

  res.status(200).json(new ApiResponse(200, bookings, "Bookings fetched successfully."));
});


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {

  console.log("💡 Incoming data to Stripe session:", req.body);
  
  try {
    const { eventTitle, price, banner } = req.body;
    try {    
    
        const imageUrl = banner 
      ? `http://localhost:4000/uploads/${banner}` 
      : undefined;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
          name: eventTitle,
          ...(imageUrl && { images: [imageUrl] }), // <-- Add only if exists
        },
            unit_amount:  Math.round(Number(price) * 100),
          },
          quantity: 1,
        },
      ],
      success_url: 'http://localhost:5173/event-registration-success',
      cancel_url: 'http://localhost:5173/event-checkout/cancel',
    });

    console.log("✅ Stripe session created:", session.url);
    res.status(200).json({ checkoutUrl: session.url });
  } catch (stripeErr) {
      console.error("❌ Stripe error:", stripeErr.message);
      res.status(500).json({ error: 'Stripe session creation failed' });
  }
 
} catch (err) {
    console.error("❌ Stripe checkout error:", err.message);
    res.status(500).json({ error: 'Stripe session creation failed' });
  }
};
