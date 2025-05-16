import mongoose from "mongoose";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import User from "../models/user.models.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
    const { username, name, email, password } = req.body;

    if ([username, name, email, password].some((field) => field?.trim() === "")) {
        throw new ApiError(400, "All fields are required.");
    }

    const existingUser = await User.findOne({
        $or: [{ username }, { email }],
    });

    if (existingUser) {
        throw new ApiError(409, "User with email or username already exists.");
    }

    const newUser = await User.create({ email, name, password, username });

    const createdUser = await User.findById(newUser._id).select("-password -refreshToken");

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while creating user.");
    }

    return res.status(201).json(new ApiResponse(200, "Created user successfully"));
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "Email and password are required");
    }

    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(401, "User invalid credentials");
    }

    const isPasswordCorrect = await user.correctPassword(password, user.password);

    if (!isPasswordCorrect) {
        throw new ApiError(401, "password invalid credentials");
    }

    // You can generate access/refresh token here and send it if needed.
    // For now just return a success response.

    return res.status(200).json(
        new ApiResponse(200, "Login successful", {
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                username: user.username,
            },
        })
    );
});

export { registerUser, loginUser };
