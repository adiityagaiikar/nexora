// backend/src/middleware/authMiddleware.js
// Author: Aditya Gaikar | Project: NEXORA
// JWT Authentication Middleware.
//
// Usage: Apply to any route that requires authentication.
//   router.get('/protected', authenticate, controllerFn);
//   router.put('/admin-only', authenticate, requireAdmin, controllerFn);

const jwt = require('jsonwebtoken');

/**
 * authenticate
 * Extracts and verifies the JWT from the Authorization header.
 * On success, attaches the decoded payload to req.user and calls next().
 * On failure, responds with 401 (missing/malformed) or 403 (invalid/expired).
 */
const authenticate = (req, res, next) => {
    // 1. Extract the header value.
    const authHeader = req.headers['authorization'];

    // 2. Validate the "Bearer <token>" format.
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    // 3. Isolate the token string (everything after "Bearer ").
    const token = authHeader.split(' ')[1];

    try {
        // 4. Verify signature and expiry using the same secret used to sign it.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Attach the decoded user payload to the request for downstream use.
        //    Shape: { id, email, role, iat, exp }
        req.user = decoded;

        next();
    } catch (err) {
        // jwt.verify throws if the token is expired, tampered with, or malformed.
        return res.status(403).json({ error: 'Token is invalid or has expired.' });
    }
};

/**
 * requireAdmin
 * Must be used AFTER authenticate.
 * Ensures the authenticated user has the 'admin' role.
 */
const requireAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden: admin access required.' });
    }
    next();
};

module.exports = { authenticate, requireAdmin };
