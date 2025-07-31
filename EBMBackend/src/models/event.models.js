import mongoose, { Schema } from "mongoose";
import Company from "./company.models.js";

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

const Event = mongoose.model("Event", eventSchema);
export default Event;