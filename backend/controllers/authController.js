// backend/controllers/authController.js
import db from "../db.js";
import bcrypt from "bcrypt";
import { transporter } from "../emailConfig.js";
// 💡 Added JWT import
import jwt from "jsonwebtoken"; 

// ⚠️ IMPORTANT: In a real project, set this secret in your .env file
// For now, using the value from your .env
const JWT_SECRET = process.env.JWT_SECRET || "your_super_secret_jwt_key"; 

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

async function sendOtpEmail(email, otp, purpose = "Verification") {
  const text = `Your ${purpose} OTP is: ${otp}. It expires in 5 minutes.`;
  return transporter.sendMail({
    from: process.env.SMTP_USER,
    to: email,
    subject: `Your ${purpose} OTP`,
    text
  });
}

// ---- Registration: send OTP (creates a pending student row if not exists) ----
export const registerSendOtp = (req, res) => {
  const { usn, name, semester, email } = req.body;
  if (!usn || !name || !semester || !email) return res.status(400).json({ success:false, message:"Missing fields" });

  // Check existing usn/email
  db.query("SELECT * FROM students WHERE usn=? OR email=?", [usn, email], (err, rows) => {
    if (err) return res.status(500).json({ success:false, message:"DB error" });
    if (rows.length > 0) return res.json({ success:false, message:"USN or email already registered" });

    const otp = generateOTP();
    const otpExpiry = Date.now() + OTP_TTL_MS;

    db.query(
      "INSERT INTO students (usn, name, semester, email, otp, otpExpiry) VALUES (?, ?, ?, ?, ?, ?)",
      [usn, name, semester, email, otp, otpExpiry],
      async (insErr) => {
        if (insErr) return res.status(500).json({ success:false, message:"Insert error" });
        try { 
            await sendOtpEmail(email, otp, "Registration");
            return res.json({ success:true, message:"OTP sent to email" });
        } catch (e){ 
            console.error("email send failed:", e);
            // 💡 FIX: Return an error if email fails, despite DB success
            return res.status(500).json({ success:false, message:"Error sending OTP. Please check server email configuration." });
        }
      }
    );
  });
};

// ---- Registration: verify OTP and set password ----
export const registerVerify = async (req, res) => {
  const { usn, email, otp, password } = req.body;
  if (!usn || !email || !otp || !password) return res.status(400).json({ success:false, message:"Missing fields" });

  db.query("SELECT * FROM students WHERE usn=? AND email=?", [usn, email], async (err, rows) => {
    if (err) return res.status(500).json({ success:false, message:"DB error" });
    if (rows.length === 0) return res.json({ success:false, message:"Record not found" });

    const user = rows[0];
    if (!user.otp || user.otp !== otp) return res.json({ success:false, message:"Invalid OTP" });
    if (!user.otpExpiry || Date.now() > Number(user.otpExpiry)) return res.json({ success:false, message:"OTP expired" });

    const hashed = await bcrypt.hash(password, 10);
    // 💡 Assume role defaults to 'student' if not set, and remove temporary OTP fields
    db.query("UPDATE students SET password=?, role='student', otp=NULL, otpExpiry=NULL WHERE id=?", [hashed, user.id], (uErr) => {
      if (uErr) return res.status(500).json({ success:false, message:"DB update error" });
      return res.json({ success:true, message:"Registration complete" });
    });
  });
};

// ---- Password login ----
export const loginPassword = (req, res) => {
  const { usn, password } = req.body;
  if (!usn || !password) return res.status(400).json({ success:false, message:"Missing fields" });

  db.query("SELECT * FROM students WHERE usn=?", [usn], async (err, rows) => {
    if (err) return res.status(500).json({ success:false, message:"DB error" });
    if (rows.length === 0) return res.json({ success:false, message:"Invalid USN" });

    const user = rows[0];
    if (!user.password) return res.json({ success:false, message:"Password not set. Verify registration OTP first." });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ success:false, message:"Incorrect password" });

    // 💡 ISSUE JWT on successful password login
    const payload = {
        id: user.id,
        usn: user.usn,
        role: user.role || 'student' // Ensure a role is always included
    };
    
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

    return res.json({ 
        success: true, 
        message: "Login success",
        token, 
        role: payload.role,
        usn: user.usn,        // Send necessary user data back to client
        semester: user.semester
    });
  });
};

// ---- Login send OTP (by email) ----
export const loginSendOtp = (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success:false, message:"Email required" });

  db.query("SELECT * FROM students WHERE email=?", [email], async (err, rows) => {
    if (err) return res.status(500).json({ success:false, message:"DB error" });
    if (rows.length === 0) return res.json({ success:false, message:"Email not found" });

    const user = rows[0];
    const otp = generateOTP();
    const otpExpiry = Date.now() + OTP_TTL_MS;

    db.query("UPDATE students SET otp=?, otpExpiry=? WHERE id=?", [otp, otpExpiry, user.id], async (uErr) => {
      if (uErr) return res.status(500).json({ success:false, message:"DB update error" });
      try { 
        await sendOtpEmail(email, otp, "Login");
        return res.json({ success:true, message:"OTP sent to email" });
      } catch (e) { 
        console.error("email send failed:", e);
        // 💡 FIX: Return an error if email fails
        return res.status(500).json({ success:false, message:"Error sending OTP. Please check server email configuration." });
      }
    });
  });
};

// ---- Login verify OTP ----
export const loginVerifyOtp = (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ success:false, message:"Missing fields" });

  db.query("SELECT * FROM students WHERE email=?", [email], (err, rows) => {
    if (err) return res.status(500).json({ success:false, message:"DB error" });
    if (rows.length === 0) return res.json({ success:false, message:"Email not found" });

    const user = rows[0];
    if (!user.otp || user.otp !== otp) return res.json({ success:false, message:"Invalid OTP" });
    if (!user.otpExpiry || Date.now() > Number(user.otpExpiry)) return res.json({ success:false, message:"OTP expired" });

    db.query("UPDATE students SET otp=NULL, otpExpiry=NULL WHERE id=?", [user.id]);
    
    // 💡 CRITICAL CHANGE: ISSUE JWT HERE
    const payload = {
        id: user.id,
        usn: user.usn,
        role: user.role || 'student' 
    };
    
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

    // Return success status, token, and role to the frontend
    return res.json({ 
        success: true, 
        message: "Login success",
        token, 
        role: payload.role,
        usn: user.usn,
        semester: user.semester
    });
    // ------------------------------------------
  });
};

// ---- Forgot password: send OTP to email ----
export const forgotSendOtp = (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success:false, message:"Email required" });

  db.query("SELECT * FROM students WHERE email=?", [email], async (err, rows) => {
    if (err) return res.status(500).json({ success:false, message:"DB error" });
    if (rows.length === 0) return res.json({ success:false, message:"Email not found" });

    const user = rows[0];
    const otp = generateOTP();
    const otpExpiry = Date.now() + OTP_TTL_MS;

    db.query("UPDATE students SET otp=?, otpExpiry=? WHERE id=?", [otp, otpExpiry, user.id], async (uErr) => {
      if (uErr) return res.status(500).json({ success:false, message:"DB update error" });
      try { 
        await sendOtpEmail(email, otp, "Password Reset");
        return res.json({ success:true, message:"OTP sent to email" });
      } catch (e) { 
        console.error("email send failed:", e);
        // 💡 FIX: Return an error if email fails
        return res.status(500).json({ success:false, message:"Error sending OTP. Please check server email configuration." });
      }
    });
  });
};

// ---- Reset password using email + otp ----
export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) return res.status(400).json({ success:false, message:"Missing fields" });

  db.query("SELECT * FROM students WHERE email=?", [email], async (err, rows) => {
    if (err) return res.status(500).json({ success:false, message:"DB error" });
    if (rows.length === 0) return res.json({ success:false, message:"Email not found" });

    const user = rows[0];
    if (!user.otp || user.otp !== otp) return res.json({ success:false, message:"Invalid OTP" });
    if (!user.otpExpiry || Date.now() > Number(user.otpExpiry)) return res.json({ success:false, message:"OTP expired" });

    const hashed = await bcrypt.hash(newPassword, 10);
    db.query("UPDATE students SET password=?, otp=NULL, otpExpiry=NULL WHERE id=?", [hashed, user.id], (uErr) => {
      if (uErr) return res.status(500).json({ success:false, message:"DB update error" });
      return res.json({ success:true, message:"Password reset successful" });
    });
  });
};