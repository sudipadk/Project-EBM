import express from "express";
import { createEvent, getAllEvents, getSingleEvent, updateEvent, deleteEvent } from "../controllers/event.controller.js";
import { upload } from "../middleware/multer.middleware.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, upload.single("banner"), createEvent);
router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);
router.put("/:id", authMiddleware, upload.single("banner"), updateEvent);
router.delete("/:id", authMiddleware, deleteEvent);

export default router;
