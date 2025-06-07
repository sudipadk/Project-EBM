import mongoose, { Schema } from "mongoose";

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
        enum: ["user", "company"],
      },
    },
  },
  { timestamps: true }
);

export const Event = mongoose.model("event", eventSchema);
