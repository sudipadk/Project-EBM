import mongoose, { Schema } from "mongoose";
import Company from "./company.models.js";
import * as h3 from "h3-js";


const eventSchema = new Schema(
  {
    eventTitle: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    eventDescription: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
     location: {
        latitude: {
          type: Number,
          required: true,
        },
        longitude: {
          type: Number,
          required: true,
        },
        h3Index: {
          type: String,
          required: false,
          index: true,
        },
      },

    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      default: 0,
    },
    eventType: {
      type: String,
      enum: ["Conference", "Workshop", "Meetup", "Seminar", "Webinar","Hackathon","Music Festival","Art Exhibition","Product Launch", "Tech Expo","Food Fair","Mobile Launch","Virtual Event"],
      required: true,
    },
    tags: [String],
    views: {
      type: Number,
      default: 0,
    },
    banner: {
      type: String,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
  },
  { timestamps: true }
);

// Pre-save hook to generate H3 index before saving or updating an event
eventSchema.pre('save', function(next) {
  // Only calculate if latitude and longitude are present and h3Index is not already set or if lat/lng changed
  if (this.location && typeof this.location.latitude === 'number' && typeof this.location.longitude === 'number') {
    const { latitude, longitude } = this.location;
    // You can adjust the resolution here. 9 is a good balance for city-level search (approx. 700m cell edge).
    // For wider searches, consider a lower resolution like 7 or 8.
    const H3_RESOLUTION = 9;
    this.location.h3Index = h3.latLngToCell(latitude, longitude, H3_RESOLUTION);
  } else {
    // If lat/lng are missing, ensure h3Index is not set to avoid issues
    this.location.h3Index = undefined;
  }
  next();
});





const Event = mongoose.model("Event", eventSchema);
export default Event;