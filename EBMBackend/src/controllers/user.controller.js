import mongoose from "mongoose";
import { asyncHandler } from "../utils/asyncHandler";
import { Request, Response } from "express";
import { ApiError } from "../utils/ApiError";
import User from "../models/user.models";
import { ApiResponse } from "../utils/ApiResponse";


const registerUser = asyncHandler(async (req, res) => {
        // user sanga magne wala haru yeshma lekhne ho

        const {username,fullName,email,password}=req.body;

        // check if any field is empty
        // if((!fullName||!email|| !password)){
        //     throw new ApiError(400,"Check if any field is empty");
        // }

        // // check if the user already exists
        // if( await User.findOne(email)){
        //     throw new ApiError(400,"User already exists, use new email to create new user.");
        // }


        //alternate process

            if ([username,fullName, email, password].some((field) => field?.trim() === "")) 
                {
                    throw new ApiError(400, "All fields are required.");
                }

            const existingUser = await User.findOne({
                $or: [{ username }, { email }],
            });

            if (existingUser) {
                throw new ApiError(409, "User with email or username already exists.");
            }

        // else create new user
        const newUser = await User.create({
            email,
            fullName,
            password,
            username: username,
        }
        ); //req.body ma hamile top mai needed fields haru lai store gareko xam

        //check if creation is failed.
        const createdUser = await User.findById(newUser._id).select("-password -refreshToken")

            if(!createdUser){
                throw new ApiError(500,"something went wrong while creating user.")
            }   
            return res.status(201).json(
                new ApiResponse(200,"Created user successfully")
            )
});

export {registerUser};