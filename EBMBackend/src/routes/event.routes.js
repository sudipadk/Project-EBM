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
  verifyJWT,  // <-- use this or verifyCompanyJWT depending on need
  verifyCompanyJWT,
  checkCompanyProfileComplete,
  restrictTo,
  generateAccessAndRefreshToken,
  verifyRefreshToken,
} from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/create", verifyJWT, upload.single("banner"), createEvent);
router.get("/search", searchEvents);
router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);
router.put("/:id", verifyJWT, upload.single("banner"), updateEvent);
router.delete("/:id", verifyJWT, deleteEvent);

export default router;
