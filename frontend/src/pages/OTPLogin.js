// frontend/src/pages/OTPLogin.js
import React, { useState } from "react";
import axios from "axios";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

function OTPLogin() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOTP = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/api/auth/login-send-otp", { email });
      alert(res.data.message);
      if (res.data.success) {
        // pass email to verify page
        navigate("/verify-login", { state: { email } });
      }
    } catch (err) {
      console.error(err);
      alert("Server error sending OTP");
    }
  };

  return (
    <div className="login-container">
      <h2>Email OTP Login</h2>

      <form onSubmit={sendOTP}>
        <input
          type="email"
          placeholder="Enter registered Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Send OTP</button>
      </form>
    </div>
  );
}

export default OTPLogin;
