import { Router } from "express";
import {
  registerUser,
  loginUser,
  updateUserProfile,
} from "../controllers/user.controller.js";

import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register-user", registerUser);
router.post("/login", loginUser);

// Protect profile update route with JWT and multer upload middleware
router.put("/profile", verifyJWT, upload.single("image"), updateUserProfile);

export default router;
