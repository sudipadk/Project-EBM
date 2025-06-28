import mongoose from "mongoose";
import Event from "../models/event.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import cloudinary from "../utils/Cloudinary.js";
import fs from "fs";

// Upload event banner image to Cloudinary
async function uploadBanner(file) {
  if (!file) return null;

  const result = await cloudinary.uploader.upload(file.path, {
    folder: "event_banners",
  });

  fs.unlinkSync(file.path); // delete local file after upload
  return result.secure_url;
}

// CREATE EVENT
const createEvent = asyncHandler(async (req, res) => {
  const {
    eventTitle,
    eventDescription,
    address,
    startDate,
    endDate,
    startTime,
    endTime,
    price,
    eventType,
    tags,
  } = req.body;

  // Role check
  if (req.role !== "company") {
    throw new ApiError(403, "Only companies can create events.");
  }

  if (
    !eventTitle ||
    !eventDescription ||
    !address ||
    !startDate ||
    !endDate ||
    !startTime ||
    !endTime ||
    !eventType
  ) {
    throw new ApiError(400, "All required fields must be provided.");
  }

  const bannerUrl = await uploadBanner(req.file);

  // Normalize tags
  let tagList = [];
  if (tags) {
    if (Array.isArray(tags)) {
      tagList = tags;
    } else if (typeof tags === "string") {
      tagList = tags.split(",").map((t) => t.trim());
    }
  }

  // Save event with createdBy referencing authenticated company ID
  const newEvent = await Event.create({
    eventTitle,
    eventDescription,
    address,
    startDate,
    endDate,
    startTime,
    endTime,
    price: Number(price) || 0,
    eventType,
    tags: tagList,
    banner: bannerUrl,
    createdBy: req.account._id, // use req.account from your middleware
  });

  return res
    .status(201)
    .json(new ApiResponse(201, newEvent, "Event created successfully."));
});

// GET ALL EVENTS
const getAllEvents = asyncHandler(async (req, res) => {
  // Assuming 'createdBy' is a ref to Company/User model
  const events = await Event.find()
    .populate({
      path: "createdBy", // populate the entire createdBy ref (not "createdBy.id")
      select: "companyName email",
    })
    .sort({ createdAt: -1 });

  return res.status(200).json(new ApiResponse(200, events, "All events fetched."));
});

// GET SINGLE EVENT BY ID
const getSingleEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid event ID format" });
  }

  const event = await Event.findById(id).populate({
    path: "createdBy", // same fix here
    select: "companyName email",
  });

  if (!event) {
    return res.status(404).json({ message: "Event not found." });
  }

  return res.status(200).json({ data: event, message: "Event fetched successfully." });
});

// UPDATE EVENT
const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id);
  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  // Company only, check ownership
  if (!event.createdBy.equals(req.account._id)) {
    throw new ApiError(403, "You are not authorized to update this event.");
  }

  let bannerUrl = event.banner;
  if (req.file) {
    bannerUrl = await uploadBanner(req.file);
  }

  Object.assign(event, req.body);
  event.banner = bannerUrl;

  await event.save();

  return res.status(200).json(new ApiResponse(200, event, "Event updated successfully."));
});

// DELETE EVENT
const deleteEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id);
  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  // Company only, check ownership
  if (!event.createdBy.equals(req.account._id)) {
    throw new ApiError(403, "You are not authorized to delete this event.");
  }

  await Event.findByIdAndDelete(id);

  return res.status(200).json(new ApiResponse(200, {}, "Event deleted successfully."));
});

// SEARCH EVENTS
const searchEvents = asyncHandler(async (req, res) => {
  const { searchQuery, locationQuery, minPrice, maxPrice, eventType, eventLocation } = req.query;

  const filter = {};

  if (searchQuery) {
    filter.$or = [
      { eventTitle: { $regex: searchQuery, $options: "i" } },
      { eventDescription: { $regex: searchQuery, $options: "i" } },
      { address: { $regex: searchQuery, $options: "i" } },
    ];
  }

  if (locationQuery) {
    filter.address = { $regex: locationQuery, $options: "i" };
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  if (eventType) {
    const types = Array.isArray(eventType) ? eventType : [eventType];
    filter.eventType = { $in: types };
  }

  if (eventLocation) {
    const locations = Array.isArray(eventLocation) ? eventLocation : [eventLocation];
    filter.address = filter.address
      ? { $regex: filter.address.$regex, $options: "i", $in: locations }
      : { $in: locations };
  }

  try {
    const events = await Event.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, events, `Found ${events.length} events`));
  } catch (error) {
    console.error("Error in searchEvents:", error);
    throw new ApiError(500, "Server error while searching events");
  }
});




const getCompanyEvents = asyncHandler(async (req, res) => {
  const companyId = req.account._id;

  const events = await Event.find({ createdBy: companyId }).sort({ createdAt: -1 });

  res.status(200).json(
    new ApiResponse(200, events, "Fetched all events created by the company")
  );
});

export {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
  searchEvents,
  getCompanyEvents,
};
