import Admin from "../models/admin.models.js";
import User from "../models/user.models.js";
import Company from "../models/company.models.js";
import jwt from "jsonwebtoken";

// REGISTER ADMIN
export const registerAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin with this email already exists" });
    }

    // Create new admin
    const admin = await Admin.create({ email, password });

    // Optional: Generate token after registration
    const token = jwt.sign({ id: admin._id, role: "admin" }, process.env.ADMIN_JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(201).json({
      message: "Admin registered successfully",
      token,
    });
  } catch (err) {
    console.error("Admin registration error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await admin.correctPassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: admin._id, role: "admin" }, process.env.ADMIN_JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({ token });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({
       message: "Server error"});
  }
};

export const changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  try {
    const admin = await Admin.findById(req.user.id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await admin.correctPassword(oldPassword, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Incorrect old password" });

    admin.password = newPassword;
    await admin.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const logoutAdmin = async (req, res) => {
  try {
    // Normally token blacklist or refresh token clear logic goes here.
    // For simplicity just send success, client deletes token.
    res.status(200).json({ message: "Logout successful" });
  } catch (err) {
    res.status(500).json({ message: "Logout failed" });
  }
};


// ✅ Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ isDeleted: { $ne: true } }); // Exclude deleted users
    res.status(200).json({ users });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// ✅ Update user status (activate/deactivate/delete)
export const updateUserStatus = async (req, res) => {
  const userId = req.params.id;
  const updates = req.body; // Example: { isActive: false } or { isDeleted: true }

  try {
    const updatedUser = await User.findByIdAndUpdate(userId, updates, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ updatedUser });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ message: "Failed to update user" });
  }
};

// ✅ Get all companies
export const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ isDeleted: { $ne: true } }); // Exclude deleted companies
    res.status(200).json({ companies });
  } catch (err) {
    console.error("Error fetching companies:", err);
    res.status(500).json({ message: "Failed to fetch companies" });
  }
};

// ✅ Update company verification status (admin-side)
export const verifyCompany = async (req, res) => {
  const companyId = req.params.id;

  try {
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    // Only verify if not already verified
    if (company.isVerified && company.verificationStep === 2) {
      return res.status(400).json({ message: "Company is already verified" });
    }

    company.isVerified = true;
    company.verificationStep = 2;

    await company.save();

    const updatedCompany = await Company.findById(companyId).select("-password -refreshToken");

    res.status(200).json({
      message: "Company verified successfully",
      company: updatedCompany,
    });
  } catch (err) {
    console.error("Error verifying company:", err);
    res.status(500).json({ message: "Failed to verify company" });
  }
};