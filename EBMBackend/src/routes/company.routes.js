import express from "express";
import { upload } from "../middlewares/multer.middleware.js";
import {
  registerCompany,
  loginCompany,
  logoutCompany,
  refreshCompanyAccessToken,
  changeCompanyPassword,
  completeCompanyProfile,
  updateCompany,
  getCurrentCompany
} from "../controllers/company.controller.js";
import {
  verifyCompanyJWT,
  verifyRefreshToken,
  checkCompanyProfileComplete
} from "../middlewares/auth.middleware.js";

const router = express.Router();

// ✅ Public routes
router.post("/register", registerCompany);
router.post("/login", loginCompany);

// ✅ Token refresh (IMPORTANT: place this BEFORE verifyCompanyJWT)
router.post("/refresh-token", verifyRefreshToken, refreshCompanyAccessToken);

// ✅ Authenticated routes
router.use(verifyCompanyJWT);

router.post("/logout", logoutCompany);
router.get("/me", getCurrentCompany);
router.patch("/change-password", changeCompanyPassword);

// ✅ Profile completion
router.post("/complete-profile",
  upload.fields([
    { name: "companyLogo", maxCount: 1 },
    { name: "panNumImg", maxCount: 1 },
    { name: "profileImg", maxCount: 1 }
  ]),
  completeCompanyProfile
);

// ✅ Routes requiring complete profile
router.use(checkCompanyProfileComplete);
router.patch("/update", updateCompany);

export default router;
