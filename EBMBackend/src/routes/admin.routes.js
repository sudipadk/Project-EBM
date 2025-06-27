import express from "express";
import {
  registerAdmin,
  loginAdmin,
  changePassword,
  logoutAdmin,
  getAllUsers,
  updateUserStatus,
  getAllCompanies, 
  verifyCompany
} from "../controllers/admin.controller.js";

import { verifyAdmin } from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/changePassword", verifyAdmin, changePassword);
router.post("/logout", verifyAdmin, logoutAdmin);

// ✅ New Routes
router.get("/users", verifyAdmin, getAllUsers);
router.put("/users/:id", verifyAdmin, updateUserStatus);

router.get("/companies", verifyAdmin, getAllCompanies);
router.patch("/companies/:id/verify", verifyAdmin, verifyCompany);

export default router;