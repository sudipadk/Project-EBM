import mongoose, { Schema } from "mongoose";


const ticketSchema = new Schema(
    {
        ticketNumber:{
            type:String,
            required: true,
            trim: true,
            index: true,
        },
        price:{
            type:String,
            required: true,
            trim: true,
        },
        eventId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"event",
        }
    },
    {timestamps:true});

export const Ticket = mongoose.model("ticket",ticketSchema);