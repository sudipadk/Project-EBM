import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import fs from "fs";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { generateAccessAndRefreshToken } from "../middlewares/auth.middleware.js";
import User from "../models/user.models.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

// ✅ Register User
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

// ✅ Login User
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid credentials");
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id, "user");

  return res.status(200).json(
    new ApiResponse(200, {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        profileImage: user.profileImage,
        role: "user",
      },
      accessToken,      // ✅ Name it "accessToken"
      refreshToken,
    }, "Login successful")
  );
});


// ✅ Logout User
const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $unset: { refreshToken: 1 }
  });

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User logged out successfully."));
});

// ✅ Refresh Token
const refreshAccessToken = asyncHandler(async (req, res) => {
  const newRefreshToken = req.cookies.refreshToken || req.body.refreshToken;

  if (!newRefreshToken) {
    throw new ApiError(401, "Unauthorized request");
  }

  try {
    const decodedToken = jwt.verify(newRefreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decodedToken?._id);

    if (!user) throw new ApiError(401, "Invalid Refresh Token");
    if (newRefreshToken !== user?.refreshToken)
      throw new ApiError(401, "Refresh token is expired or used.");

    const options = {
      httpOnly: true,
      secure: true,
    };

    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(new ApiResponse(200, { accessToken, refreshToken }, "Access Token Refreshed"));
  } catch (error) {
    throw new ApiError(402, error?.message || "Invalid refresh token");
  }
});

// ✅ Change Password
const changeCurrentPassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.user?._id);
  const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);

  if (!isPasswordCorrect) {
    throw new ApiError(400, "Invalid old password.");
  }

  user.password = newPassword;
  await user.save({ validateBeforeSave: false });

  return res.status(200).json(new ApiResponse(200, {}, "Your password is changed."));
});

// ✅ Get Current User
const getCurrentUser = asyncHandler(async (req, res) => {
  if (!req.account) {
    throw new ApiError(404, "User not found");
  }

  return res.status(200).json(
    new ApiResponse(200, req.account, "User details retrieved successfully")
  );
});



// ✅ Update User Profile
const updateUserProfile = asyncHandler(async (req, res) => {
  const userId = req.account?._id;
  const { name, username, email, phone } = req.body;

  let address;
  let socialLinks;

  // Helper function to safely parse JSON strings or accept objects
  const parseField = (field, fieldName) => {
    if (!field) return undefined;

    if (typeof field === "string") {
      try {
        return JSON.parse(field);
      } catch {
        throw new ApiError(400, `Invalid ${fieldName} format`);
      }
    } else if (typeof field === "object") {
      return field;
    } else {
      throw new ApiError(400, `Invalid ${fieldName} format`);
    }
  };

  address = parseField(req.body.address, "address");
  socialLinks = parseField(req.body.socialLinks, "socialLinks");

  const updateData = {};

  if (name) updateData.name = name;

  if (username) {
    const existingUser = await User.findOne({ username });
    if (existingUser && existingUser._id.toString() !== userId.toString()) {
      throw new ApiError(409, "Username already taken");
    }
    updateData.username = username;
  }

  if (email) {
    const existingEmail = await User.findOne({ email });
    if (existingEmail && existingEmail._id.toString() !== userId.toString()) {
      throw new ApiError(409, "Email already in use");
    }
    updateData.email = email;
  }

  if (phone) updateData.phone = phone;
  if (address) updateData.address = address;
  if (socialLinks) updateData.socialLinks = socialLinks;

  if (req.file) {
    const cloudUrl = await uploadToCloudinary(req.file.path, "user_profiles");
    updateData.profileImage = cloudUrl;

    // Optionally remove local file after upload
    fs.unlink(req.file.path, (err) => {
      if (err) console.error("Failed to remove temp file:", err);
    });
  }

  const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select("-password -refreshToken");

  res.status(200).json(new ApiResponse(200, updatedUser, "Profile updated successfully"));
});




export {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  changeCurrentPassword,
  getCurrentUser,
  updateUserProfile,
};