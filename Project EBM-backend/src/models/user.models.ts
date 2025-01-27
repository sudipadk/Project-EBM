import mongoose, { Schema } from "mongoose";

const userSchema= new Schema({
    username: {
        type: String,
        lowercase: true,
        required: true,
        unique: true,
        trim: true,
        min: [4, "Username must be atleast 4 character"],
        max: [20, "Username must be atmost 20 character"],
        index: true,
    },
    email: {
        type: String,
        trim: true,
        unique: true,
        required: true,
    },
    fullName: {
        type: String,
        required: true,
        trim: true,
        index: true,
    },
    phone:{
        type: String,
        required: true,
        trim: true,
    }
    ,
    password: {
        type: String,
        required: [true, "Password is required"],
        max: [16, "At most 16 character"],
        min: [8, "Must be atleast 8 character"]
    },
    address:{
        type:String,
        required: true,
        trim: true,
        index: true,
    },
    profileImg:{
        type:String,
        required: true,
    },
    refreshToken: {
        type: String,
    }

},{timestamps:true});

export const user = mongoose.model("user",userSchema);