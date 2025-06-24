import express from "express";
import { loginAdmin, changePassword,logoutAdmin } from "../controllers/adminController.js";
import { verifyAdmin } from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/change-password", verifyAdmin, changePassword);
router.post("/logout", verifyAdmin, logoutAdmin);


export default router;
