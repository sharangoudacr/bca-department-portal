// backend/routes/authRoutes.js
import express from "express";
import {
  registerSendOtp,
  registerVerify,
  loginPassword,
  loginSendOtp,
  loginVerifyOtp,
  forgotSendOtp,
  resetPassword
} from "../controllers/authController.js";

const router = express.Router();

// Registration
router.post("/register-send-otp", registerSendOtp);
router.post("/register-verify", registerVerify);

// Classic password login
router.post("/login", loginPassword);

// OTP login
router.post("/login-send-otp", loginSendOtp);
router.post("/login-verify-otp", loginVerifyOtp);

// Forgot password & reset
router.post("/forgot-send-otp", forgotSendOtp);
router.post("/reset-password", resetPassword);

export default router;
