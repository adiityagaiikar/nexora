// backend/src/routes/productRoutes.js
// Author: Aditya Gaikar | Project: NEXORA
// Mounts product endpoints on the /api/products prefix.

const express      = require('express');
const {
	getAllProducts,
	getProductById,
	getProductReviews,
	createProductReview,
	updateStock,
} = require('../controllers/productController');
const { authenticate, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/products — Public: anyone can browse the catalog.
router.get('/', getAllProducts);

// GET /api/products/:id — Public: fetch full details for one product.
router.get('/:id', getProductById);

// GET /api/products/:id/reviews — Public: fetch reviews with reviewer names.
router.get('/:id/reviews', getProductReviews);

// POST /api/products/:id/reviews — Authenticated users can submit a review.
router.post('/:id/reviews', authenticate, createProductReview);

// PUT /api/products/:id/stock — Admin only: requires a valid JWT with role='admin'.
router.put('/:id/stock', authenticate, requireAdmin, updateStock);

module.exports = router;
