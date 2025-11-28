import express from "express";
import { uploadMarks, getMarks } from "../controllers/marksController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const router = express.Router();

// Faculty upload: Requires authentication AND faculty role
router.post("/upload", protect, restrictTo('faculty'), uploadMarks);

// Student view: Requires authentication
router.get("/view/:usn", protect, getMarks);

export default router;