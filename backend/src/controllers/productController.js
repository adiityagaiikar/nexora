// backend/src/controllers/productController.js
// Author: Aditya Gaikar | Project: NEXORA
// Handles product catalog read operations and admin stock management.

const pool = require('../config/db');

// ─── GET /api/products ───────────────────────────────────────────────────────
/**
 * Fetch all products ordered by creation date (newest first).
 * Public endpoint — no auth required.
 */
const getAllProducts = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT
                id,
                name,
                type,
                category,
                price_inr,
                stock_count,
                image_url,
                tag,
                specs,
                created_at
             FROM products
             ORDER BY created_at DESC`
        );

        res.status(200).json({ products: result.rows });
    } catch (err) {
        next(err);
    }
};

// ─── GET /api/products/:id ──────────────────────────────────────────────────
/**
 * Fetch full details for a single product including review aggregates.
 */
const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `SELECT
                p.id,
                p.name,
                p.type,
                p.category,
                p.price_inr,
                p.stock_count,
                p.image_url,
                p.tag,
                p.specs,
                p.created_at,
                COALESCE(ROUND(AVG(r.rating)::numeric, 1), 0) AS average_rating,
                COUNT(r.id)::int AS review_count
             FROM products p
             LEFT JOIN reviews r ON r.product_id = p.id
             WHERE p.id = $1
             GROUP BY p.id`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: `Product with id ${id} not found.` });
        }

        res.status(200).json({ product: result.rows[0] });
    } catch (err) {
        next(err);
    }
};

// ─── GET /api/products/:id/reviews ──────────────────────────────────────────
/**
 * Fetch all reviews for a product including reviewer name.
 */
const getProductReviews = async (req, res, next) => {
    try {
        const { id } = req.params;

        const productExists = await pool.query('SELECT id FROM products WHERE id = $1', [id]);
        if (productExists.rows.length === 0) {
            return res.status(404).json({ error: `Product with id ${id} not found.` });
        }

        const result = await pool.query(
            `SELECT
                r.id,
                r.product_id,
                r.user_id,
                u.name AS user_name,
                r.rating,
                r.comment,
                r.created_at
             FROM reviews r
             JOIN users u ON u.id = r.user_id
             WHERE r.product_id = $1
             ORDER BY r.created_at DESC`,
            [id]
        );

        res.status(200).json({ reviews: result.rows });
    } catch (err) {
        next(err);
    }
};

// ─── POST /api/products/:id/reviews ─────────────────────────────────────────
/**
 * Authenticated users can create or update their review for a product.
 */
const createProductReview = async (req, res, next) => {
    try {
        const { id: productId } = req.params;
        const { rating, comment } = req.body;
        const userId = req.user.id;

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({ error: 'rating must be an integer between 1 and 5.' });
        }

        if (!comment || typeof comment !== 'string' || comment.trim().length < 5) {
            return res.status(400).json({ error: 'comment must be at least 5 characters.' });
        }

        const productExists = await pool.query('SELECT id FROM products WHERE id = $1', [productId]);
        if (productExists.rows.length === 0) {
            return res.status(404).json({ error: `Product with id ${productId} not found.` });
        }

        const result = await pool.query(
            `INSERT INTO reviews (product_id, user_id, rating, comment)
             VALUES ($1, $2, $3, $4)
             ON CONFLICT (product_id, user_id)
             DO UPDATE SET
                rating = EXCLUDED.rating,
                comment = EXCLUDED.comment,
                created_at = NOW()
             RETURNING id, product_id, user_id, rating, comment, created_at`,
            [productId, userId, rating, comment.trim()]
        );

        const reviewWithUser = await pool.query(
            `SELECT r.id, r.product_id, r.user_id, u.name AS user_name, r.rating, r.comment, r.created_at
             FROM reviews r
             JOIN users u ON u.id = r.user_id
             WHERE r.id = $1`,
            [result.rows[0].id]
        );

        res.status(201).json({
            message: 'Review submitted successfully.',
            review: reviewWithUser.rows[0],
        });
    } catch (err) {
        next(err);
    }
};

// ─── PUT /api/products/:id/stock ─────────────────────────────────────────────
/**
 * Admin-only: Update the stock_count for a specific product.
 * Protected by authenticate + requireAdmin middleware in the route file.
 *
 * Body: { stock_count: <number> }
 * The DB CHECK constraint ensures stock_count cannot go below 0.
 */
const updateStock = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { stock_count } = req.body;

        // Validate the incoming value.
        if (stock_count === undefined || typeof stock_count !== 'number' || stock_count < 0) {
            return res.status(400).json({
                error: 'stock_count must be a non-negative number.',
            });
        }

        // Parameterized query prevents SQL injection.
        const result = await pool.query(
            `UPDATE products
             SET stock_count = $1
             WHERE id = $2
             RETURNING id, name, stock_count`,
            [stock_count, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: `Product with id ${id} not found.` });
        }

        res.status(200).json({
            message: 'Stock updated successfully.',
            product: result.rows[0],
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    getProductReviews,
    createProductReview,
    updateStock,
};
