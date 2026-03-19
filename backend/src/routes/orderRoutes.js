// backend/src/routes/orderRoutes.js
// Author: Aditya Gaikar | Project: NEXORA
// Mounts order endpoints on the /api/orders prefix.

const express    = require('express');
const { checkout, getMyOrders } = require('../controllers/orderController');
const { authenticate }          = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/orders/checkout — Requires a valid JWT (user must be logged in).
// The full transactional checkout lives in orderController.
router.post('/checkout', authenticate, checkout);

// GET /api/orders/my-orders — Requires JWT. Returns the caller's order history.
router.get('/my-orders', authenticate, getMyOrders);

module.exports = router;
