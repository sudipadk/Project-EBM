import bcrypt from "bcrypt";
import Company from "../models/company.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import {
  generateAccessAndRefreshToken,
  verifyRefreshToken
} from "../middlewares/auth.middleware.js";

// REGISTER COMPANY (No location required)
const registerCompany = asyncHandler(async (req, res) => {
  const { email, companyName, password } = req.body;

  if (!email || !companyName || !password) {
    throw new ApiError(400, "Email, company name, and password are required");
  }

  // Check if company email already exists
  const existing = await Company.findOne({ email });
  if (existing) {
    throw new ApiError(409, "Company with this email already exists");
  }

  // Hash password before saving
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create new company document (address omitted here)
  const newCompany = await Company.create({
    email,
    companyName,
    password: hashedPassword,
    verificationStep: 1,
    isVerified: false,
  });

  // Fetch the company without password and refreshToken fields
  const createdCompany = await Company.findById(newCompany._id).select("-password -refreshToken");

  return res.status(201).json(
    new ApiResponse(
      201,
      createdCompany,
      "Company registered successfully. Please complete your profile."
    )
  );
});

// LOGIN COMPANY
const loginCompany = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const company = await Company.findOne({ email });
  if (!company) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, company.password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid credentials");
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(company._id, "company");

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(200, {
        _id: company._id,
        companyName: company.companyName,
        email: company.email,
        role: "company",
        isVerified: company.isVerified,
        verificationStep: company.verificationStep,
        accessToken,
        refreshToken,
      }, "Login successful")
    );
});


// COMPLETE PROFILE (Requires location)
const completeCompanyProfile = asyncHandler(async (req, res) => {
  const company = req.company; // Company set by verifyCompanyJWT middleware

  if (company.verificationStep === 2 && company.isVerified) {
    throw new ApiError(400, "Profile already completed");
  }

  const {
    companyType,
    description,
    phone,
    estdDate,
    ownerId,
    address = {},
    socials = {}
  } = req.body;

  const { street, city, district, lat, lng } = address;

  // Validate required profile + address fields
  if (!companyType || !phone || !estdDate || !street || !city || !district) {
    throw new ApiError(400, "All profile fields and complete address are required");
  }

  // Update company profile fields
  company.companyType = companyType;
  company.description = description?.trim() || ""; // ✅ Safely handle description
  company.phone = phone;
  company.estdDate = new Date(estdDate);
  company.ownerId = ownerId;
  company.address = { street, city, district, lat, lng };

  // Handle socials safely
  company.socials = {
    instagram: socials.instagram?.trim() || "",
    facebook: socials.facebook?.trim() || "",
    x: socials.x?.trim() || ""
  };

  // Mark as profile completed
  company.verificationStep = 2;
  company.isVerified = true;

  // Handle file uploads
  if (req.files) {
    if (req.files.companyLogo) company.companyLogo = req.files.companyLogo[0].path;
    if (req.files.panNumImg) company.panNumImg = req.files.panNumImg[0].path;
    if (req.files.profileImg) company.profileImg = req.files.profileImg[0].path;
  }

  await company.save({ validateBeforeSave: false });

  const updatedCompany = await Company.findById(company._id).select("-password -refreshToken");

  return res
    .status(200)
    .json(new ApiResponse(200, updatedCompany, "Profile completed successfully"));
});


// GET CURRENT COMPANY
const getCurrentCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.company._id).select("-password -refreshToken");

  if (!company) {
    throw new ApiError(404, "Company not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, company, "Company details retrieved successfully"));
});

// UPDATE COMPANY (no email, verificationStep, or isVerified allowed)
const updateCompany = asyncHandler(async (req, res) => {
  const updates = req.body;
  const companyId = req.company._id;

  const restrictedFields = ["isVerified", "verificationStep", "email"];
  restrictedFields.forEach((field) => {
    if (updates[field]) {
      throw new ApiError(403, `Cannot update ${field} field`);
    }
  });

  const company = await Company.findByIdAndUpdate(
    companyId,
    updates,
    { new: true, runValidators: true }
  ).select("-password -refreshToken");

  if (!company) {
    throw new ApiError(404, "Company not found");
  }

  return res.status(200).json(new ApiResponse(200, company, "Company updated successfully"));
});

// CHANGE PASSWORD
const changeCompanyPassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const company = req.company;

  if (!oldPassword || !newPassword) {
    throw new ApiError(400, "Both old and new passwords are required");
  }

  const isPasswordValid = await company.isPasswordCorrect(oldPassword);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid current password");
  }

  company.password = newPassword;
  await company.save();

  return res.status(200).json(new ApiResponse(200, {}, "Password changed successfully"));
});

// LOGOUT
const logoutCompany = asyncHandler(async (req, res) => {
  await Company.findByIdAndUpdate(req.company._id, {
    $set: { refreshToken: undefined }
  });

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "Company logged out successfully"));
});

// REFRESH TOKEN
const refreshCompanyAccessToken = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;

  if (!incomingRefreshToken) {
    throw new ApiError(401, "Unauthorized request");
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    req.account._id,
    req.role
  );

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, {
      accessToken,
      refreshToken
    }, "Access token refreshed"));
});

export {
  registerCompany,
  loginCompany,
  logoutCompany,
  refreshCompanyAccessToken,
  changeCompanyPassword,
  completeCompanyProfile,
  updateCompany,
  getCurrentCompany
};