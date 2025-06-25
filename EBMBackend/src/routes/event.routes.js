import { Router } from "express";
import {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
  searchEvents,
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

// ✅ Public routes
router.get("/search", searchEvents);
router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);

export default router;
