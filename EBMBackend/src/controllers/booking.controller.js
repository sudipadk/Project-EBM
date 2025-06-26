import { Booking } from "../models/booking.models.js";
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
