import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Login.css";

function VerifyRegisterOTP() {
  const [otp, setOtp] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const { usn, name, semester, email } = location.state;

  const verify = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:4000/api/auth/register-verify", {
      usn, name, semester, email, otp
    });

    alert(res.data.message);

    if (res.data.success) navigate("/");
  };

  return (
    <div className="login-container">
      <h2>Verify Email OTP</h2>

      <form onSubmit={verify}>
        <input 
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button type="submit">Verify & Register</button>
      </form>
    </div>
  );
}

export default VerifyRegisterOTP;
