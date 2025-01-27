import mongoose, { Schema } from "mongoose";

const companySchema= new Schema({
    // username: {
    //     type: String,
    //     lowercase: true,
    //     required: true,
    //     unique: true,
    //     trim: true,
    //     min: [4, "Username must be atleast 4 character"],
    //     max: [20, "Username must be atmost 20 character"],
    //     index: true,
    // },

    email: {
        type: String,
        trim: true,
        unique: true,
        required: true,
    },
    //address baaki xa arko tarika ho lekhne
    address:{
            type:String,
            required: true,
            trim: true,
            index: true,
    },

    companyName: {
        type: String,
        required: true,
        trim: true,
        index: true,
    },
    //optional
    companyType: {
        type: String,
        required: true,
        trim: true,
    },
    companyLogo:{
        type:String,
        required: true,
    },
    panNumImg:{
        type:String,
        required: true,
    },
    estdDate:{
        type:String,
        required: true,
    },
    phone:{
        type: String,
        required: true,
        trim: true,
    },
    ownerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        max: [16, "At most 16 character"],
        min: [8, "Must be atleast 8 character"]
    },
    profileImg:{
        type:String,
        required: true,
    },

    refreshToken: {
        type: String,
    },
    refreshTokenExp: {
        type:Date,
    },

    resetCode: {
        type: String,
    },
    resetCodeExp: {
        type:Date,
    }

},{timestamps:true});

export const Company = mongoose.model("company",companySchema);