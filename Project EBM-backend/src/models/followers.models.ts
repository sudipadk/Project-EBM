import mongoose, { Schema } from "mongoose";


const followerSchema = new Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"user",
        },
        companyId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"company",
        }
    },{timestamps:true});

export const Follower = mongoose.model("follower",followerSchema);