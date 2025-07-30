import { Router } from "express";
import {
  registerUser,
  loginUser,
  updateUserProfile,
  getCurrentUser,
} from "../controllers/user.controller.js";

import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register-user", registerUser);
router.post("/login", loginUser);

router.get("/me", verifyJWT, getCurrentUser);

// Protect profile update route with JWT and multer upload middleware
router.put("/profile", verifyJWT, upload.single("profileImage"), updateUserProfile);

export default router;
