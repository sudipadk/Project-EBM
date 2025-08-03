import mongoose from "mongoose";
import Event from "../models/event.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
// import { reverseGeocode } from "../utils/ReverseGeoCode.js";
import * as h3 from "h3-js";

// CREATE EVENT
const createEvent = asyncHandler(async (req, res) => {
  // Destructure all fields from req.body, which is populated by Multer
// console.log("Creating event with data:", req.body);
//   console.log("Uploaded file:", req.file);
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
    latitude, // Use 'latitude' and 'longitude' to match the frontend form fields
    longitude,
  } = req.body;

  if (req.role !== "company") {
    throw new ApiError(403, "Only companies can create events.");
  }

  // A more robust check for required fields, including lat/lng
  if (
    !eventTitle ||
    !eventDescription ||
    !startDate ||
    !endDate ||
    !startTime ||
    !endTime ||
    !eventType ||
    !latitude || // Check if latitude is falsy (empty string, null, undefined)
    !longitude // Check if longitude is falsy
  ) {
    throw new ApiError(400, "Missing required fields (including lat/lng).");
  }

  // The uploaded file is available via req.file after Multer runs
  const bannerFile = req.file;

  // Add validation to ensure a banner file was uploaded
  if (!bannerFile) {
    throw new ApiError(400, "Event banner image is required.");
  }

  // Assuming your multer middleware saves the file and provides a path
  const bannerUrl = `${req.protocol}://${req.get("host")}/uploads/${bannerFile.filename}`;

  const tagList = Array.isArray(tags)
    ? tags
    : typeof tags === "string"
    ? tags.split(",").map((t) => t.trim())
    : [];

  const newEvent = await Event.create({
    eventTitle,
    eventDescription,
    address,
    location: {
      latitude: parseFloat(latitude), // Use parseFloat for more precise conversion
      longitude: parseFloat(longitude),
      // h3Index will be set automatically by the pre-save hook
    },
    startDate,
    endDate,
    startTime,
    endTime,
    price: parseFloat(price) || 0,
    eventType,
    tags: tagList,
    banner: bannerUrl,
    createdBy: req.account._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, newEvent, "Event created successfully."));
});


//get Nearby events

// GET NEARBY EVENTS - NEW CONTROLLER
const getNearbyEvents = asyncHandler(async (req, res) => {
  const { latitude, longitude, radiusKm, resolution } = req.query; // query params from frontend

  if (!latitude || !longitude || !radiusKm) {
    throw new ApiError(400, "Please provide latitude, longitude, and radiusKm for nearby search.");
  }

  const userLatitude = parseFloat(latitude);
  const userLongitude = parseFloat(longitude);
  const searchRadius = parseFloat(radiusKm);
  const searchResolution = parseInt(resolution) || 9; // Default H3 resolution

  // Basic validation for coordinates and radius
  if (isNaN(userLatitude) || isNaN(userLongitude) || isNaN(searchRadius) || searchRadius <= 0) {
    throw new ApiError(400, "Invalid latitude, longitude, or radiusKm.");
  }

  // Convert user's location to an H3 index at the specified resolution
  const userH3Index = h3.latLngToCell(userLatitude, userLongitude, searchResolution);

  // Determine the K-ring distance based on the desired radius and resolution
  // This is a crucial part for accuracy. The `gridDisk` (k-ring) parameter `k`
  // represents the number of hexagonal rings. We need to estimate `k` from `radiusKm`.
  // The average cell edge length varies by resolution.
  // Below is a lookup table for approximate average edge lengths at specific resolutions in meters.
  // Source: https://h3geo.org/docs/core-library/h3api/h3GetHexArea/
  const resolutionToApproxKm = {
    0: 1100.0, 1: 420.0, 2: 160.0, 3: 61.0, 4: 23.0,
    5: 8.9, 6: 3.4, 7: 1.3, 8: 0.49, 9: 0.19, // 190 meters avg edge length for res 9
    10: 0.075, 11: 0.029, 12: 0.011, 13: 0.0044, 14: 0.0017, 15: 0.00066
  };
  const approxCellEdgeKm = resolutionToApproxKm[searchResolution] || 0.19; // Default to res 9 if not found

  // Calculate `k` based on radiusKm and approximate cell edge length.
  // A cell's "radius" is roughly its edge length. We want enough rings to cover the desired radius.
  // Add a small buffer (e.g., +1) to ensure the full radius is covered.
  let kRingDistance = Math.ceil(searchRadius / approxCellEdgeKm);
  kRingDistance = Math.max(0, kRingDistance); // Ensure k is not negative

  // Get all H3 indexes within the specified K-Ring distance
  const nearbyH3Indexes = h3.gridDisk(userH3Index, kRingDistance);

  // Query MongoDB for events whose h3Index is in the nearbyH3Indexes array
  const events = await Event.find({
    "location.h3Index": { $in: nearbyH3Indexes }, // Querying the nested h3Index
    startDate: { $gte: new Date() }, // Only show future events
  })
    .populate({
      path: "createdBy",
      select: "companyName email",
    })
    .sort({ startDate: 1, startTime: 1 }); // Sort by upcoming date/time

  return res.status(200).json(new ApiResponse(200, events, `Found ${events.length} nearby events.`));
});




// Other controllers (unchanged logic, with minor cleanups)
const getAllEvents = asyncHandler(async (req, res) => {
  const events = await Event.find()
    .populate({
      path: "createdBy",
      select: "companyName email",
    })
    .sort({ createdAt: -1 });

  return res.status(200).json(new ApiResponse(200, events, "All events fetched."));
});

const getSingleEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid event ID format.");
  }

  const event = await Event.findById(id).populate({
    path: "createdBy",
    select: "companyName email",
  });

  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  return res.status(200).json(new ApiResponse(200, event, "Event fetched."));
});

const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const event = await Event.findById(id);
  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  if (!event.createdBy.equals(req.account._id)) {
    throw new ApiError(403, "Not authorized to update this event.");
  }

  let bannerUrl = event.banner;
  if (req.file) {
    bannerUrl = `/uploads/${req.file.filename}`;
  }

  // If lat/lng are provided in the update, update the location object
  if (req.body.lat !== undefined && req.body.lng !== undefined) {
    event.location.latitude = Number(req.body.lat);
    event.location.longitude = Number(req.body.lng);
    // H3 index will be recalculated by the pre-save hook
  }

  // Assign other fields
  Object.assign(event, req.body);
  event.banner = bannerUrl;

  await event.save(); // The pre-save hook will run here

  return res.status(200).json(new ApiResponse(200, event, "Event updated."));
});

const deleteEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const event = await Event.findById(id);
  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  if (!event.createdBy.equals(req.account._id)) {
    throw new ApiError(403, "Not authorized to delete this event.");
  }

  await Event.findByIdAndDelete(id);

  return res.status(200).json(new ApiResponse(200, {}, "Event deleted."));
});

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
      ? { ...filter.address, $in: locations }
      : { $in: locations };
  }

  const events = await Event.find(filter).sort({ createdAt: -1 });

  return res.status(200).json(new ApiResponse(200, events, `Found ${events.length} events.`));
});

const getCompanyEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ createdBy: req.account._id }).sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, events, "Company events fetched."));
});

export {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
  searchEvents,
  getCompanyEvents,
  getNearbyEvents
};
