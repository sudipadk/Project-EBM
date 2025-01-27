import mongoose, { Schema } from "mongoose";

const ratingSchema= new Schema({
    ratings:{
        type:String,
        required: true,
    },
    review:{
        type:String,
        required: true,
    },
    companyId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"company",
    }


},{timestamps:true});

export const Rating = mongoose.model("rating",ratingSchema);