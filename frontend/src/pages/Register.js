import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { configuredAxios, useAuth } from "../utils/AuthContext"; // 💡 Use configuredAxios and useAuth
import "../styles/Login.css";

function Register() {
  const [usn, setUsn] = useState("");
  const [name, setName] = useState("");
  const [semester, setSemester] = useState("");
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
      const res = await configuredAxios.post("/auth/register-send-otp", {
        usn, name, semester, email
      });
  
      alert(res.data.message);
  
      if (res.data.success) {
        navigate("/verify-register", {
          state: { usn, name, semester, email }
        });
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error starting registration.");
    }
  };

  return (
    <div className="login-container">
      <h2>Register</h2>

      <form onSubmit={handleSendOTP}>
        <input type="text" placeholder="USN" value={usn} onChange={(e) => setUsn(e.target.value)} required />
        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="number" placeholder="Semester" value={semester} onChange={(e) => setSemester(e.target.value)} required />
        <input type="email" placeholder="Email ID" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <button type="submit">Send OTP</button>
      </form>

      <p>Already have an account? <Link to="/">Login</Link></p>
    </div>
  );
}

export default Register;