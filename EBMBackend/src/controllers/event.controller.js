import { Event } from "../models/event.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import cloudinary from "../utils/Cloudinary.js"; // Cloudinary configured instance
import fs from "fs";

// Helper to upload banner and remove local file
async function uploadBanner(file) {
  if (!file) return null;

  const result = await cloudinary.uploader.upload(file.path, {
    folder: "event_banners",
  });
  fs.unlinkSync(file.path); // remove temp local file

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
  } = req.body;

  if (
    !eventTitle ||
    !eventDescription ||
    !address ||
    !startDate ||
    !endDate ||
    !startTime ||
    !endTime
  ) {
    throw new ApiError(400, "All fields are required.");
  }

  const bannerUrl = await uploadBanner(req.file);

  const newEvent = await Event.create({
    eventTitle,
    eventDescription,
    address,
    startDate,
    endDate,
    startTime,
    endTime,
    banner: bannerUrl,
    createdBy: {
      id: req.user._id,
      role: req.user.role, // "user" or "company"
    },
  });

  return res
    .status(201)
    .json(new ApiResponse(201, newEvent, "Event created successfully."));
});

// GET ALL EVENTS
const getAllEvents = asyncHandler(async (req, res) => {
  // You can implement filtering here based on query params if needed

  const events = await Event.find()
    .populate({
      path: "createdBy.id",
      select: "name email", // adapt to user/company schema
    })
    .sort({ createdAt: -1 });

  return res.status(200).json(new ApiResponse(200, events, "All events fetched."));
});

// GET SINGLE EVENT BY ID
const getSingleEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id).populate({
    path: "createdBy.id",
    select: "name email",
  });

  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  return res.status(200).json(new ApiResponse(200, event, "Event fetched successfully."));
});

// UPDATE EVENT
const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await Event.findById(id);
  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  // Authorization check: Only creator can update
  if (!event.createdBy.id.equals(req.user._id)) {
    throw new ApiError(403, "You are not authorized to update this event.");
  }

  // Handle banner update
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

  // Authorization check: Only creator can delete
  if (!event.createdBy.id.equals(req.user._id)) {
    throw new ApiError(403, "You are not authorized to delete this event.");
  }

  await Event.findByIdAndDelete(id);

  return res.status(200).json(new ApiResponse(200, {}, "Event deleted successfully."));
});

const searchEvents = asyncHandler(async (req, res) => {
  const {
    query,
    location,
    minPrice,
    maxPrice,
    eventTypes,
    tags, // Add support if needed
  } = req.query;

  const filter = {};

  // Handle search query
  if (query && query.trim() !== "") {
    filter.$or = [
      { eventTitle: { $regex: query.trim(), $options: "i" } },
      { eventDescription: { $regex: query.trim(), $options: "i" } },
      { address: { $regex: query.trim(), $options: "i" } },
    ];
  }

  // Handle location filter
  if (location && location.trim() !== "") {
    if (filter.$or) {
      filter.$and = [
        { $or: filter.$or },
        { address: { $regex: location.trim(), $options: "i" } },
      ];
      delete filter.$or;
    } else {
      filter.address = { $regex: location.trim(), $options: "i" };
    }
  }

  // Handle price range
  if (
    (minPrice && minPrice.trim() !== "") ||
    (maxPrice && maxPrice.trim() !== "")
  ) {
    filter.price = {};
    if (minPrice && minPrice.trim() !== "") {
      filter.price.$gte = Number(minPrice);
    }
    if (maxPrice && maxPrice.trim() !== "") {
      filter.price.$lte = Number(maxPrice);
    }
  }

  // Handle event types (array or comma-separated string)
  if (eventTypes && eventTypes.trim() !== "") {
    const typesArray = Array.isArray(eventTypes)
      ? eventTypes
      : eventTypes.split(",").map((type) => type.trim());
    filter.eventType = { $in: typesArray };
  }

  // OPTIONAL: Handle tags
  if (tags && tags.trim() !== "") {
    const tagsArray = Array.isArray(tags)
      ? tags
      : tags.split(",").map((tag) => tag.trim());
    filter.tags = { $in: tagsArray };
  }

  // Query the database
  const events = await Event.find(filter)
    .populate({
      path: "createdBy.id",
      select: "name email",
    })
    .sort({ createdAt: -1 });

  console.log("Search filter:", JSON.stringify(filter, null, 2));
  console.log("Query Params:", req.query);

  return res
    .status(200)
    .json(new ApiResponse(200, events, "Events filtered successfully."));
});



export {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
  searchEvents
};