import mongoose, { Schema } from "mongoose";
import User  from "./user.models.js";
import  {Company}  from "./company.models.js";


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
    // In your event.model.js
    price: {
      type: Number,
      default: 0
    },
    eventType: {
      type: String,
      enum: ["Conference", "Workshop", "Meetup", "Seminar", "Webinar"],
      required: true
    },
    tags: [{
      type: String
    }],
    views: {
      type: Number,
      default: 0
    },
    banner: {
      type: String, // URL of banner image (Cloudinary)
      required: false,
    },
    createdBy: {
      id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: "createdBy.role", // dynamic reference to User or Company
      },
      role: {
        type: String,
        required: true,
        enum: ["User", "Company"],
      },
    },
  },
  { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;