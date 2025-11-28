import React from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function StudentDashboard() {
  return (
    <div className="dashboard-page">

      <div className="dashboard-header">
        <h1>BCA Student Dashboard</h1>
        <p>Welcome to your student portal</p>
      </div>

      <div className="dashboard-cards">

        <Link to="/marks" className="dash-card">
          <h3>📘 View Marks</h3>
          <p>Check internal and semester marks</p>
        </Link>

        <Link to="/timetable" className="dash-card">
          <h3>🗓 Timetable</h3>
          <p>View your daily class schedule</p>
        </Link>

        <Link to="/fees" className="dash-card">
          <h3>💰 Fee Payment</h3>
          <p>Pay academic fees online</p>
        </Link>

        <Link to="/materials" className="dash-card">
          <h3>📚 Study Materials</h3>
          <p>Download notes & resources</p>
        </Link>

      </div>

    </div>
  );
}

export default StudentDashboard;
