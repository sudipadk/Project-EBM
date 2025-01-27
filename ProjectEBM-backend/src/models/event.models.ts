import { timeStamp } from "console";
import mongoose, { Schema } from "mongoose";

const eventSchema= new Schema({
    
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
    address:{
        type:String,
        required: true,
        trim: true,
        index: true,
    },
    startDate:{
        type:Date,
        required: true,
    },
    endDate:{
        type:Date,
        required: true,
    },
    startTime:{
        type:timeStamp,
        required: true,
    },
    endTime:{
        type:timeStamp,
        required: true,
    },
    companyId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"company",
    }
},{timestamps:true});

export const Event = mongoose.model("event",eventSchema);