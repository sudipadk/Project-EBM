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

  // Find existing booking (if any)
  const existingBooking = await Booking.findOne({
    eventId,
    userId: user._id,
  });

  if (existingBooking) {
    if (existingBooking.status === "cancelled") {
      // Check time difference from cancellation to now
      const cancelledAt = existingBooking.updatedAt || existingBooking.bookingDate;
      // Use updatedAt if you update on cancel, else fallback to bookingDate

      const now = new Date();
      const diffMs = now - new Date(cancelledAt);
      const diffHours = diffMs / (1000 * 60 * 60);

      if (diffHours < 1) {
        throw new ApiError(400, "You can re-book only after 1 hour from cancellation.");
      }
      // else: allow booking by continuing below
    } else {
      // Booking is confirmed or pending
      throw new ApiError(409, "You have already booked this event.");
    }
  }

  // Create new booking
  const booking = await Booking.create({
    eventId,
    userId: user._id,
    name: user.name,
    email: user.email,
    phone,
    status: "confirmed",  // or "pending" if payment is needed first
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

  const bookings = await Booking.find({ eventId, status: { $ne: "cancelled" } }) // exclude cancelled
    .populate("userId", "name email phone profileImg")
    .sort({ bookingDate: -1 });

  res.status(200).json(new ApiResponse(200, bookings, "Bookings fetched successfully."));
});



const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {

  console.log("💡 Incoming data to Stripe session:", req.body);

  try {
    const { eventTitle, price, banner } = req.body;
    try {

      // const imageUrl = banner
      //   ? http://localhost:4000/uploads/${banner}
      //   : undefined;

      //   const session = await stripe.checkout.sessions.create({
      //     payment_method_types: ['card'],
      //     mode: 'payment',
      //     line_items: [
      //     {
      //       price_data: {
      //         currency: 'usd',
      //         product_data: {
      //       name: eventTitle,
      //       ...(imageUrl && { images: [imageUrl] }), // <-- Add only if exists
      //     },
      //         unit_amount:  Math.round(Number(price) * 100),
      //       },
      //       quantity: 1,
      //     },
      //   ],
      //   success_url: 'http://localhost:5173/event-registration-success',
      //   cancel_url: 'http://localhost:5173/event-checkout/cancel',
      // });

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: eventTitle,
                ...(imageUrl && { images: [imageUrl] }),
              },
              unit_amount: Math.round(Number(price) * 100),
            },
            quantity: 1,
          },
        ],
        metadata: {
          eventId: String(req.body.eventId),
          userId: String(req.account._id),
        },
        success_url: 'http://localhost:5173/event-registration-success?session_id={CHECKOUT_SESSION_ID}',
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


//check bookings of an user:
export const checkBooking = asyncHandler(async (req, res) => {
  const { userId, eventId } = req.query;

  if (!userId || !eventId) {
    throw new ApiError(400, "Missing userId or eventId");
  }

  const booking = await Booking.findOne({ userId, eventId, status: { $ne: "cancelled" } });

  return res.status(200).json(new ApiResponse(200, { booked: !!booking }, "Booking status checked."));
});

export const cancelBooking = asyncHandler(async (req, res) => {
  const user = req.account;
  const { eventId } = req.query;

  if (!eventId) {
    throw new ApiError(400, "Event ID is required to cancel booking.");
  }

  // Find the booking
  const booking = await Booking.findOne({ userId: user._id, eventId });
  if (!booking) {
    throw new ApiError(404, "Booking not found.");
  }

  // Find the event to check start date/time
  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  // Calculate the difference between now and event startDate + startTime
  // Assuming event.startDate is a Date string and event.startTime is "HH:mm" or similar
  const eventStartDate = new Date(event.startDate);

  if (event.startTime) {
    const [hours, minutes] = event.startTime.split(":").map(Number);
    eventStartDate.setHours(hours, minutes, 0, 0);
  }

  const now = new Date();
  const diffMs = eventStartDate - now; // difference in milliseconds
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours < 24) {
    throw new ApiError(400, "Cancellation period has passed. You can only cancel at least 24 hours before the event start.");
  }

  // Option 1: Physically delete the booking
  // await Booking.deleteOne({ _id: booking._id });

  // Option 2: Soft cancel by updating status
  booking.status = "cancelled";
  await booking.save();

  return res.status(200).json(new ApiResponse(200, { cancelled: true }, "Booking cancelled successfully."));
});




export const confirmPaidBooking = asyncHandler(async (req, res) => {
  const { sessionId } = req.body;
  const user = req.account;

  if (!sessionId) {
    throw new ApiError(400, "Missing sessionId");
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const eventId = session.metadata?.eventId;
  // const userId = session.metadata?.userId;
  const userId = new mongoose.Types.ObjectId(session.metadata?.userId);


  if (!eventId || !userId) {
    throw new ApiError(400, "Invalid session metadata");
  }

  // Prevent duplicate bookings
  const existing = await Booking.findOne({ eventId, userId });
  if (existing) {
    return res.status(200).json(new ApiResponse(200, existing, "Booking already exists."));
  }

  const booking = await Booking.create({
    eventId,
    userId,
    name: user.name,
    email: user.email,
    phone: user.phone,
    status: "confirmed"
  });

  res.status(201).json(new ApiResponse(201, booking, "Booking confirmed"));
});

// booking.routes.js or similar
export const ticketBooking = async (req, res) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findById(bookingId).populate("eventId");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json(booking);
  } catch (error) {
    console.error("Error fetching booking", error);
    res.status(500).json({ message: "Server error" });
  }
};