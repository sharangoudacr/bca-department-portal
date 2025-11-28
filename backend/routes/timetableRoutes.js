import express from "express";
import { uploadTimetable, getTimetable } from "../controllers/timetableController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const router = express.Router();

// Faculty upload: Requires authentication AND faculty role
router.post("/upload", protect, restrictTo('faculty'), uploadTimetable);

// Students view: Requires authentication
router.get("/view", protect, getTimetable);

export default router;