// backend/middleware/authMiddleware.js
import jwt from "jsonwebtoken";

// This should match the secret in authController.js and your .env file
const JWT_SECRET = process.env.JWT_SECRET || "your_super_secret_jwt_key"; 

// Middleware to verify token and protect routes
export const protect = (req, res, next) => {
    // 1. Check for the Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    }

    // Extract the token (Bearer <token> -> we take <token>)
    const token = authHeader.split(' ')[1];

    try {
        // 2. Verify and decode the token
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // 3. Attach user data (id, usn, role) to the request object
        req.user = decoded; 
        
        // 4. Continue processing the route
        next();
    } catch (ex) {
        // Token verification failed (expired, tampered, etc.)
        res.status(400).json({ success: false, message: 'Invalid token.' });
    }
};

// Middleware to restrict access based on user role
export const restrictTo = (role) => (req, res, next) => {
    // req.user is guaranteed to exist here due to the 'protect' middleware running first
    if (!req.user || req.user.role !== role) {
        return res.status(403).json({ success: false, message: 'Access denied. Insufficient privileges.' });
    }
    next();
};