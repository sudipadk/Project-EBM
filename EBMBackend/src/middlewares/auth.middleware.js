import jwt from "jsonwebtoken";
import { Company } from "../models/company.models.js";
import User from "../models/user.models.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * Middleware to verify JWT and attach user/company to request
 */
export const verifyJWT = asyncHandler(async (req, res, next) => {
  try {
    // Get token from cookies or Authorization header
    const token = req.cookies?.accessToken || 
                 req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, "Unauthorized request");
    }

    // Verify access token
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    
    let account;
    if (decoded.role === "user") {
      account = await User.findById(decoded._id).select(
        "-password -refreshToken"
      );
    } else if (decoded.role === "company") {
      account = await Company.findById(decoded._id).select(
        "-password -refreshToken"
      );
    }

    if (!account) {
      throw new ApiError(401, "Invalid access token");
    }

    // Attach account to request
    req.account = account;
    req.role = decoded.role;
    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid access token");
  }
});

/**
 * Middleware specifically for company authentication
 * Adds company-specific checks
 */
export const verifyCompanyJWT = asyncHandler(async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken || 
                 req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, "Unauthorized request");
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    
    if (decoded.role !== "company") {
      throw new ApiError(403, "Company access required");
    }

    const company = await Company.findById(decoded._id).select(
      "-password -refreshToken"
    );

    if (!company) {
      throw new ApiError(401, "Invalid company access token");
    }

    // Attach company to request
    req.company = company;
    req.role = "company";
    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid company access token");
  }
});

/**
 * Middleware to check if company has completed profile
 */
export const checkCompanyProfileComplete = asyncHandler(async (req, res, next) => {
  if (!req.company) {
    throw new ApiError(401, "Company authentication required");
  }

  if (!req.company.isVerified || req.company.verificationStep < 2) {
    throw new ApiError(403, "Please complete your company profile to access this resource");
  }

  next();
});

/**
 * Role-based access control middleware
 */
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.role)) {
      throw new ApiError(403, "You don't have permission to perform this action");
    }
    next();
  };
};

/**
 * Util to generate access and refresh tokens (enhanced version)
 */
export const generateAccessAndRefreshToken = async (id, role = "user") => {
  if (!id) throw new ApiError(400, "ID is required to generate tokens");
  if (!["user", "company"].includes(role)) {
    throw new ApiError(400, "Invalid role specified");
  }

  const payload = { 
    _id: id, 
    role,
    // You can add additional claims here if needed
  };

  const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "15m",
  });

  const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "7d",
  });

  // Save refresh token in appropriate model
  const Model = role === "user" ? User : Company;
  await Model.findByIdAndUpdate(id, {
    refreshToken,
    refreshTokenExp: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
  });

  return { accessToken, refreshToken };
};

/**
 * Middleware to verify refresh token
 */
export const verifyRefreshToken = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.refreshToken || req.body?.refreshToken;

  if (!token) {
    throw new ApiError(401, "Refresh token is required");
  }

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    
    let account;
    if (decoded.role === "user") {
      account = await User.findOne({
        _id: decoded._id,
        refreshToken: token,
      });
    } else if (decoded.role === "company") {
      account = await Company.findOne({
        _id: decoded._id,
        refreshToken: token,
      });
    }

    if (!account) {
      throw new ApiError(401, "Invalid refresh token");
    }

    req.account = account;
    req.role = decoded.role;
    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid refresh token");
  }
});