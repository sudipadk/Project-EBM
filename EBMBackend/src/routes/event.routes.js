import { Router } from "express";
import {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
  searchEvents,
  getCompanyEvents,
  getNearbyEvents
} from "../controllers/event.controller.js";

import { upload } from "../middlewares/multer.middleware.js";
import {
  verifyCompanyJWT,
  checkCompanyProfileComplete,
} from "../middlewares/auth.middleware.js";

const router = Router();

router.post(
  "/create",
  verifyCompanyJWT,
  checkCompanyProfileComplete,
  upload.single("banner"),
  createEvent
);

router.put(
  "/:id",
  verifyCompanyJWT,
  checkCompanyProfileComplete,
  upload.single("banner"),
  updateEvent
);

router.delete(
  "/:id",
  verifyCompanyJWT,
  checkCompanyProfileComplete,
  deleteEvent
);

router.get(
  "/company/me",
  verifyCompanyJWT,
  checkCompanyProfileComplete,
  getCompanyEvents
);




// ✅ Public routes
router.get("/nearby", getNearbyEvents);
router.get("/search", searchEvents);
router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);

export default router;
