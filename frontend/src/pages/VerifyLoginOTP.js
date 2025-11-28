// frontend/src/pages/VerifyLoginOTP.js (UPDATED)
import React, { useState } from "react";
// 💡 Use configuredAxios and useAuth for state management
import { useLocation, useNavigate } from "react-router-dom";
import { configuredAxios, useAuth } from "../utils/AuthContext"; 
import "../styles/Login.css";

function VerifyLoginOTP() {
  const [otp, setOtp] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  // 💡 Access the login function from context
  const { login } = useAuth(); 

  const email = location.state?.email;

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      // 💡 Use configuredAxios instance
      const res = await configuredAxios.post("/auth/login-verify-otp", { email, otp });
      alert(res.data.message);
      
      if (res.data.success) {
        const { token, role, usn, semester } = res.data; 

        // 💡 CRITICAL CHANGE: Call the context login function 
        login(token, role, usn, semester);
        
        // 💡 Navigate based on the returned role
        if (role === 'student') {
            navigate("/student/dashboard");
        } else if (role === 'faculty') {
            navigate("/faculty/dashboard");
        } else {
            navigate("/dashboard"); // Fallback
        }
        
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Server error verifying OTP");
    }
  };

  return (
    <div className="login-container">
      <h2>Enter OTP</h2>
      <p>OTP sent to: <b>{email}</b></p>

      <form onSubmit={handleVerify}>
        <input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button type="submit">Verify OTP</button>
      </form>
    </div>
  );
}

export default VerifyLoginOTP;