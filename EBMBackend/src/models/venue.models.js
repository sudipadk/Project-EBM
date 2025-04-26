import mongoose from "mongoose";

const venueSchema = new mongoose.Schema({
    venueName: {
        type: String,
        required: true,
        trim: true,
        index: true,
    },

    // arko tarika le lekhne ho, feri lekhna parxa arko tarika le

    address:{
        type:String,
        required: true,
        trim: true,
        index: true,
    },
    companyId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"company",
    },
    isdeleted:{
        type:Boolean,
        default:false,
    }
},{timestamps:true});

export const Venue = mongoose.model("venue",venueSchema);