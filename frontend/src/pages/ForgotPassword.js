import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOTP = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:4000/api/auth/forgot-send-otp", { email });

    alert(res.data.message);

    if (res.data.success) {
      navigate("/reset-password", { state: { email } });
    }
  };

  return (
    <div className="login-container">
      <h2>Forgot Password</h2>

      <form onSubmit={sendOTP}>
        <input
          type="email"
          placeholder="Enter Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Send OTP</button>
      </form>
    </div>
  );
}

export default ForgotPassword;
