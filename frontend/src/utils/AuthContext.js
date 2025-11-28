// src/utils/AuthContext.js (Updated for Production Env)
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// 1. Define the API Base URL using the environment variable
// Vercel will set this in the final step (Step 3).
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:4000/api";
const TOKEN_KEY = "authToken";
const ROLE_KEY = "userRole";

// Create the Auth Context
const AuthContext = createContext();

// Function to use inside components
export const useAuth = () => useContext(AuthContext);

// --- JWT Management Functions ---

// Function to configure Axios to send the token
const configureAxiosHeaders = (token) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }
};

// Custom Axios instance using the base URL
// Use API_BASE_URL here for the custom instance
export const configuredAxios = axios.create({
  baseURL: API_BASE_URL, 
});

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  
  // Load initial state from localStorage
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const role = localStorage.getItem(ROLE_KEY);

    if (token && role) {
      configureAxiosHeaders(token);
      setIsAuthenticated(true);
      setUserRole(role);
    }
  }, []);

  // Function to call on successful login/logout
  const login = (token, role, usn, semester) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(ROLE_KEY, role);
    // Persist additional data your components expect
    localStorage.setItem("usn", usn);
    localStorage.setItem("semester", semester);

    configureAxiosHeaders(token);
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    localStorage.removeItem("usn");
    localStorage.removeItem("semester");

    configureAxiosHeaders(null);
    setIsAuthenticated(false);
    setUserRole(null);
  };

  const value = {
    isAuthenticated,
    userRole,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};