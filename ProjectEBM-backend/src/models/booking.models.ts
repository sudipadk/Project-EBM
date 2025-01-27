import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    
    venueId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"company",
    },
    startDate:{
        type:Date,
        required: true,
    },
    endDate:{
        type:Date,
        required: true,
    },
},{timestamps:true});

export const Booking = mongoose.model("booking",bookingSchema);