import jwt from "jsonwebtoken";
import Company from "../models/company.models.js";
import User from "../models/user.models.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * Middleware to verify JWT and attach user/company to request
 */
export const verifyJWT = asyncHandler(async (req, res, next) => {
  const authHeader = req.header("Authorization");
  let token = req.cookies?.accessToken;

  if (!token && authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }
 console.log("verifyJWT token:", token); 
 
  if (!token) throw new ApiError(401, "Unauthorized request");

  const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  let account;

  if (decoded.role === "user") {
    account = await User.findById(decoded._id).select("-password -refreshToken");
  } else if (decoded.role === "company") {
    account = await Company.findById(decoded._id).select("-password -refreshToken");
  }

  if (!account) throw new ApiError(401, "Invalid access token");

  req.account = account;
  req.role = decoded.role;
  next();
});


/**
 * Middleware specifically for company authentication
 */
export const verifyCompanyJWT = asyncHandler(async (req, res, next) => {
  const authHeader = req.header("Authorization");
  let token = req.cookies?.accessToken;

  if (!token && authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) throw new ApiError(401, "Unauthorized request");

  const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

  if (decoded.role !== "company") throw new ApiError(403, "Company access required");

  const company = await Company.findById(decoded._id).select("-password -refreshToken");
  if (!company) throw new ApiError(401, "Invalid company access token");

  req.account = company;
  req.company = company;
  req.role = "company";
  next();
});


/**
 * Middleware to check if company has completed profile
 */
export const checkCompanyProfileComplete = asyncHandler(async (req, res, next) => {
  if (!req.account) throw new ApiError(401, "Company authentication required");

  if (!req.account.isVerified || req.account.verificationStep < 2) {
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
 * Generate access + refresh tokens and save refreshToken in DB
 */
export const generateAccessAndRefreshToken = async (id, role = "user") => {
  if (!id) throw new ApiError(400, "ID is required to generate tokens");
  if (!["user", "company"].includes(role)) throw new ApiError(400, "Invalid role specified");

  const payload = { _id: id, role };

  const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "2h",
  });

  const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "7d",
  });

  const Model = role === "user" ? User : Company;
  await Model.findByIdAndUpdate(id, {
    refreshToken,
    refreshTokenExp: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return { accessToken, refreshToken };
};

/**
 * Verify refresh token middleware (for token renewal)
 */
export const verifyRefreshToken = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.refreshToken || req.body?.refreshToken;
  if (!token) throw new ApiError(401, "Refresh token is required");

  const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
  let account;

  if (decoded.role === "user") {
    account = await User.findOne({ _id: decoded._id, refreshToken: token }).select("-password");
  } else if (decoded.role === "company") {
    account = await Company.findOne({ _id: decoded._id, refreshToken: token }).select("-password");
  }

  if (!account) throw new ApiError(401, "Invalid refresh token");

  console.log("Decoded refresh token:", decoded);
console.log("Matched account:", account);

  req.account = account;
  req.role = decoded.role;
  next();
});
