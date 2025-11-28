import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
// 💡 Add the CSS import here
import "../styles/Navbar.css"; 

export default function Navbar() {
  const { isAuthenticated, userRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); 
    navigate("/"); 
  };

  const branding = (
    <div className="navbar-branding">
      <h2>BCA Department</h2>
    </div>
  );

  let navLinks;

  if (isAuthenticated) {
    if (userRole === 'student') {
      navLinks = (
        <>
          <Link to="/student/dashboard">Dashboard</Link>
          <Link to="/marks">Marks</Link>
          <Link to="/materials">Materials</Link>
          <button onClick={handleLogout} className="logout-button">Logout ({userRole})</button>
        </>
      );
    } 
    else if (userRole === 'faculty') {
      navLinks = (
        <>
          <Link to="/faculty/dashboard">Faculty Dashboard</Link>
          <button onClick={handleLogout} className="logout-button">Logout ({userRole})</button>
        </>
      );
    }
    else {
      navLinks = (
        <>
          <Link to="/">Home</Link>
          <button onClick={handleLogout} className="logout-button">Logout</button>
        </>
      );
    }
    
  } else {
    navLinks = (
      <>
        <Link to="/">Login (Password)</Link>
        <Link to="/otp-login">Login (OTP)</Link>
        <Link to="/register">Register</Link>
      </>
    );
  }

  return (
    <nav className="navbar">
      {branding}
      {/* 💡 Use the class for styling the links container */}
      <div className="navbar-links"> 
        {navLinks}
      </div>
    </nav>
  );
}