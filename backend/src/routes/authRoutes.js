// backend/src/routes/authRoutes.js
// Author: Aditya Gaikar | Project: NEXORA
// Mounts auth endpoints on the /api/auth prefix (set in server.js).

const express        = require('express');
const { register, login } = require('../controllers/authController');

const router = express.Router();

// POST /api/auth/register
router.post('/register', register);

// POST /api/auth/login
router.post('/login', login);

module.exports = router;
