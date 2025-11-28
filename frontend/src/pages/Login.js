import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { configuredAxios, useAuth } from "../utils/AuthContext"; // 💡 Use configuredAxios and useAuth
import "../styles/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated, userRole } = useAuth(); // 💡 Get auth state

  // 💡 Check authentication status on load
  useEffect(() => {
    if (isAuthenticated) {
      if (userRole === 'student') {
        navigate("/student/dashboard", { replace: true });
      } else if (userRole === 'faculty') {
        navigate("/faculty/dashboard", { replace: true });
      }
    }
  }, [isAuthenticated, userRole, navigate]);

  const handleSendOTP = async (e) => {
    e.preventDefault();

    try {
      // 💡 Use configuredAxios
      const res = await configuredAxios.post("/auth/login-send-otp", {
        email
      });
  
      alert(res.data.message);
  
      if (res.data.success) {
        navigate("/verify-login", { state: { email } });
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error sending OTP.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login with Email OTP</h2>

      <form onSubmit={handleSendOTP}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Send OTP</button>
      </form>

      <p><Link to="/forgot-password">Forgot Password?</Link></p>
      <p>New user? <Link to="/register">Register</Link></p>
    </div>
  );
}

export default Login;