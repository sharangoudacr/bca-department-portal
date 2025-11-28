import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// 💡 Import AuthProvider and useAuth from the utility you created
import { AuthProvider, useAuth } from './utils/AuthContext'; 

// Import Components
import Navbar from './components/Navbar';
import Login from "./pages/Login";
import Register from "./pages/Register";
import OTPLogin from "./pages/OTPLogin";
import VerifyRegisterOTP from "./pages/VerifyRegisterOTP";
import VerifyLoginOTP from "./pages/VerifyLoginOTP";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Student Pages
import StudentDashboard from "./pages/StudentDashboard";
import ViewMarks from "./pages/ViewMarks";
import Timetable from "./pages/Timetable";
import FeePayment from "./pages/FeePayment";
import StudyMaterials from "./pages/StudyMaterials";

// 💡 Assuming you have a Faculty Dashboard component
import FacultyDashboard from "./pages/FacultyDashboard"; 


// =========================================================================
// 1. ProtectedRoute Component: Ensures user is logged in and has the correct role
// =========================================================================

const ProtectedRoute = ({ element: Component, allowedRoles }) => {
  const { isAuthenticated, userRole } = useAuth();
  
  // 1. If not authenticated, redirect to the login page
  if (!isAuthenticated) {
    // 💡 Navigate to the main login route (/)
    return <Navigate to="/" replace />;
  }

  // 2. If authenticated but role doesn't match, redirect or show error
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // 💡 Redirect unauthorized users back to the correct dashboard based on their role
    if (userRole === 'student') return <Navigate to="/student/dashboard" replace />;
    if (userRole === 'faculty') return <Navigate to="/faculty/dashboard" replace />;
    // Fallback if role is authenticated but not handled
    return <h2>403 Forbidden: Insufficient Privileges</h2>; 
  }

  // 3. If authenticated and authorized, render the component
  return Component;
};


// =========================================================================
// 2. Main AppRoutes Component
// =========================================================================

function AppRoutes() {
    return (
        <>
            <Navbar />
            <Routes>
                {/* --------------------- Public Authentication Routes --------------------- */}
                
                {/* Main Login page */}
                <Route path="/" element={<Login />} />
                
                {/* All other unauthenticated steps */}
                <Route path="/register" element={<Register />} />
                <Route path="/otp-login" element={<OTPLogin />} />
                <Route path="/verify-register" element={<VerifyRegisterOTP />} />
                <Route path="/verify-login" element={<VerifyLoginOTP />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* --------------------- Protected Student Routes --------------------- */}
                
                {/* Student Dashboard */}
                <Route 
                    path="/student/dashboard" 
                    element={<ProtectedRoute element={<StudentDashboard />} allowedRoles={['student']} />} 
                />
                
                {/* Student Features */}
                <Route 
                    path="/marks" 
                    element={<ProtectedRoute element={<ViewMarks />} allowedRoles={['student']} />} 
                />
                <Route 
                    path="/timetable" 
                    element={<ProtectedRoute element={<Timetable />} allowedRoles={['student']} />} 
                />
                <Route 
                    path="/fees" 
                    element={<ProtectedRoute element={<FeePayment />} allowedRoles={['student']} />} 
                />
                <Route 
                    path="/materials" 
                    element={<ProtectedRoute element={<StudyMaterials />} allowedRoles={['student']} />} 
                />

                {/* --------------------- Protected Faculty Routes --------------------- */}
                
                {/* Faculty Dashboard */}
                <Route 
                    path="/faculty/dashboard" 
                    element={<ProtectedRoute element={<FacultyDashboard />} allowedRoles={['faculty']} />} 
                />
                
                {/* 💡 Add more faculty routes here (e.g., /faculty/upload-marks) */}
                

                {/* --------------------------- Fallback Route --------------------------- */}
                <Route path="*" element={<h2>404 Not Found</h2>} />
            </Routes>
        </>
    );
}

// =========================================================================
// 3. Root Component with AuthProvider
// =========================================================================

function App() {
  return (
    <Router>
      {/* 💡 Wrap the entire application in the AuthProvider */}
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;