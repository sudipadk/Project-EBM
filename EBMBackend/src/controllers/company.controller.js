import { Company } from "../models/company.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import {
  verifyCompanyJWT,
  checkCompanyProfileComplete,
  generateAccessAndRefreshToken,
  verifyRefreshToken
} from "../middlewares/auth.middleware.js";

// REGISTER COMPANY (No auth required)
const registerCompany = asyncHandler(async (req, res) => {
  const { email, companyName, password } = req.body;
  const { street, city, district, lat, lng } = req.body.address || {};

  if (!email || !companyName || !password || !street || !city || !district) {
    throw new ApiError(400, "All required fields must be filled");
  }

  const existing = await Company.findOne({ email });
  if (existing) {
    throw new ApiError(409, "Company with this email already exists");
  }

  const newCompany = await Company.create({
    email,
    companyName,
    password,
    address: { street, city, district, lat, lng },
    verificationStep: 1,
    isVerified: false
  });

  const createdCompany = await Company.findById(newCompany._id)
    .select("-password -refreshToken");

  return res
    .status(201)
    .json(new ApiResponse(201, createdCompany, "Company registered successfully. Please complete your profile."));
});

// LOGIN COMPANY (No auth required)
const loginCompany = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const company = await Company.findOne({ email });
  if (!company) {
    throw new ApiError(401, "Invalid credentials");
  }

  // const isPasswordValid = await password.isEquals(password);
  if (password!== company.password) {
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
    .json(new ApiResponse(200, {
      _id: company._id,
      companyName: company.companyName,
      email: company.email,
      isVerified: company.isVerified,
      verificationStep: company.verificationStep,
      accessToken,
      refreshToken
    }, "Login successful"));
});

// COMPLETE PROFILE (Requires company auth but not complete profile)
const completeCompanyProfile = asyncHandler(async (req, res) => {
  const company = req.company;
  
  if (company.verificationStep === 2 && company.isVerified) {
    throw new ApiError(400, "Profile already completed");
  }

  const {
    companyType,
    phone,
    estdDate,
    ownerId
  } = req.body;

  if (!companyType || !phone || !estdDate) {
    throw new ApiError(400, "All profile fields are required");
  }

  // Update company profile
  company.companyType = companyType;
  company.phone = phone;
  company.estdDate = estdDate;
  company.ownerId = ownerId;
  company.verificationStep = 2;
  company.isVerified = true; // Or false if admin verification needed

  // Handle file uploads if using multer
  if (req.files) {
    if (req.files.companyLogo) company.companyLogo = req.files.companyLogo[0].path;
    if (req.files.panNumImg) company.panNumImg = req.files.panNumImg[0].path;
    if (req.files.profileImg) company.profileImg = req.files.profileImg[0].path;
  }

  await company.save({ validateBeforeSave: false });

  const updatedCompany = await Company.findById(company._id)
    .select("-password -refreshToken");

  return res
    .status(200)
    .json(new ApiResponse(200, updatedCompany, "Profile completed successfully"));
});

// GET CURRENT COMPANY (Requires auth)
const getCurrentCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.company._id)
    .select("-password -refreshToken");
  
  if (!company) {
    throw new ApiError(404, "Company not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, company, "Company details retrieved successfully"));
});

// UPDATE COMPANY (Requires auth and complete profile)
const updateCompany = asyncHandler(async (req, res) => {
  const updates = req.body;
  const companyId = req.company._id;

  // Prevent changing verification status or email
  const restrictedFields = ['isVerified', 'verificationStep', 'email'];
  restrictedFields.forEach(field => {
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

  return res
    .status(200)
    .json(new ApiResponse(200, company, "Company updated successfully"));
});

// CHANGE PASSWORD (Requires auth)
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

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Password changed successfully"));
});

// LOGOUT COMPANY (Requires auth)
const logoutCompany = asyncHandler(async (req, res) => {
  await Company.findByIdAndUpdate(
    req.company._id,
    {
      $set: { refreshToken: undefined }
    },
    { new: true }
  );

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

// REFRESH TOKEN (Uses verifyRefreshToken middleware)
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