import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Login.css";

function ResetPassword() {
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const handleReset = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:4000/api/auth/reset-password", {
      email,
      otp,
      newPassword
    });

    alert(res.data.message);

    if (res.data.success) navigate("/");
  };

  return (
    <div className="login-container">
      <h2>Reset Password</h2>

      <form onSubmit={handleReset}>
        <input type="text" placeholder="OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required />
        <input type="password" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />

        <button type="submit">Reset Password</button>
      </form>
    </div>
  );
}

export default ResetPassword;
