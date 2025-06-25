import express from "express";
import { registerAdmin, loginAdmin, changePassword, logoutAdmin } from "../controllers/admin.controller.js";
import { verifyAdmin } from "../middlewares/adminAuth.middleware.js";

const router = express.Router();


router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/change-password", verifyAdmin, changePassword);
router.post("/logout", verifyAdmin, logoutAdmin);

export default router;
