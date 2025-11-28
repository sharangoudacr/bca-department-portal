import express from "express";
import { uploadMaterial, getMaterials } from "../controllers/materialsController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const router = express.Router();

// Faculty upload: Requires authentication AND faculty role
router.post("/upload", protect, restrictTo('faculty'), uploadMaterial);

// Students view: Requires authentication (student or faculty)
router.get("/view", protect, getMaterials); 

export default router;