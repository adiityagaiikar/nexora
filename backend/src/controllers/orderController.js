// backend/src/controllers/orderController.js
// Author: Aditya Gaikar | Project: NEXORA
//
// ─── THE MOST CRITICAL BACKEND FILE ─────────────────────────────────────────
// This controller handles checkout using a PostgreSQL TRANSACTION to guarantee
// atomicity. Either ALL of the following happen, or NONE of them do:
//   1. Stock is verified and decremented for every item.
//   2. The order record is inserted.
//   3. All order_item records are inserted.
//
// If any step fails (e.g., out-of-stock), the entire transaction is ROLLED BACK
// and the database is left unchanged.
// ─────────────────────────────────────────────────────────────────────────────

const pool = require('../config/db');

// ─── POST /api/orders/checkout ───────────────────────────────────────────────
/**
 * Secure transactional checkout.
 *
 * Request body:
 * {
 *   items: [
 *     { productId: "uuid", quantity: 2 },
 *     { productId: "uuid", quantity: 1 }
 *   ]
 * }
 *
 * The authenticated user is taken from req.user (set by authMiddleware).
 */
const checkout = async (req, res, next) => {
    const { items } = req.body;
    const userId = req.user.id; // Injected by the authenticate middleware.

    // ── Input Validation ──────────────────────────────────────────────────────
    if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Cart is empty or invalid.' });
    }

    for (const item of items) {
        if (!item.productId || typeof item.quantity !== 'number' || item.quantity < 1) {
            return res.status(400).json({
                error: 'Each item must have a valid productId and a quantity >= 1.',
            });
        }
    }

    // ── Acquire a dedicated client from the pool for the transaction ──────────
    // We MUST use the same client for BEGIN, all queries, COMMIT, and ROLLBACK.
    // Using pool.query() for a transaction would spread queries across random
    // connections, breaking atomicity.
    const client = await pool.connect();

    try {
        // ── STEP 1: BEGIN ─────────────────────────────────────────────────────
        await client.query('BEGIN');

        let totalAmount = 0;
        const purchasedItems = []; // Accumulates data for the final invoice.

        // ── STEP 2: Stock Verification + Deduction Loop ───────────────────────
        for (const item of items) {
            // FOR UPDATE locks the row for the duration of this transaction.
            // This prevents a race condition where two simultaneous checkouts
            // both read "stock = 1" and both proceed, over-selling to -1.
            const productResult = await client.query(
                `SELECT id, name, price_inr, stock_count
                 FROM products
                 WHERE id = $1
                 FOR UPDATE`,
                [item.productId]
            );

            if (productResult.rows.length === 0) {
                // Product doesn't exist — rollback and inform the client.
                await client.query('ROLLBACK');
                return res.status(404).json({
                    error: `Product with id "${item.productId}" not found.`,
                });
            }

            const product = productResult.rows[0];

            // Check if requested quantity is available.
            if (product.stock_count < item.quantity) {
                // Not enough stock — ROLLBACK everything and return a clear error.
                await client.query('ROLLBACK');
                return res.status(409).json({
                    error: `Insufficient stock for "${product.name}". Available: ${product.stock_count}, Requested: ${item.quantity}.`,
                });
            }

            // Deduct the stock atomically within this transaction.
            await client.query(
                `UPDATE products
                 SET stock_count = stock_count - $1
                 WHERE id = $2`,
                [item.quantity, product.id]
            );

            // Accumulate the line-item total.
            const lineTotal = Number(product.price_inr) * item.quantity;
            totalAmount += lineTotal;

            // Save details for inserting into order_items and the invoice response.
            purchasedItems.push({
                productId:        product.id,
                name:             product.name,
                quantity:         item.quantity,
                priceAtPurchase:  Number(product.price_inr),
                lineTotal,
            });
        }

        // ── STEP 3: Insert the parent Order record ────────────────────────────
        const orderResult = await client.query(
            `INSERT INTO orders (user_id, total_amount, status)
             VALUES ($1, $2, 'processing')
             RETURNING id, user_id, total_amount, status, created_at`,
            [userId, totalAmount]
        );

        const newOrder = orderResult.rows[0];

        // ── STEP 4: Insert all Order Item records ─────────────────────────────
        for (const item of purchasedItems) {
            await client.query(
                `INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase)
                 VALUES ($1, $2, $3, $4)`,
                [newOrder.id, item.productId, item.quantity, item.priceAtPurchase]
            );
        }

        // ── STEP 5: COMMIT ────────────────────────────────────────────────────
        // All checks passed, all inserts/updates succeeded — persist everything.
        await client.query('COMMIT');

        // ── STEP 6: Return the Invoice ────────────────────────────────────────
        res.status(201).json({
            message: 'Order placed successfully.',
            invoice: {
                orderId:     newOrder.id,
                status:      newOrder.status,
                totalAmount: newOrder.total_amount,
                placedAt:    newOrder.created_at,
                items:       purchasedItems,
            },
        });
    } catch (err) {
        // ── ROLLBACK on any unexpected error ──────────────────────────────────
        // This catches any unhandled DB errors (e.g., constraint violation,
        // network issues) and ensures the DB is left in a clean state.
        await client.query('ROLLBACK');
        next(err); // Forward to the global error handler in server.js
    } finally {
        // ── ALWAYS release the client back to the pool ────────────────────────
        // Without this, the pool will eventually exhaust all connections.
        client.release();
    }
};

// ─── GET /api/orders/my-orders ───────────────────────────────────────────────
/**
 * Fetch the authenticated user's order history.
 * Joins order_items and products to return a full receipt per order.
 */
const getMyOrders = async (req, res, next) => {
    try {
        const userId = req.user.id;

        // Aggregate items per order using JSON aggregation.
        const result = await pool.query(
            `SELECT
                o.id            AS order_id,
                o.total_amount,
                o.status,
                o.created_at,
                JSON_AGG(
                    JSON_BUILD_OBJECT(
                        'product_id',        oi.product_id,
                        'name',              p.name,
                        'quantity',          oi.quantity,
                        'price_at_purchase', oi.price_at_purchase
                    )
                ) AS items
             FROM orders o
             JOIN order_items oi ON oi.order_id = o.id
             JOIN products    p  ON p.id        = oi.product_id
             WHERE o.user_id = $1
             GROUP BY o.id
             ORDER BY o.created_at DESC`,
            [userId]
        );

        res.status(200).json({ orders: result.rows });
    } catch (err) {
        next(err);
    }
};

module.exports = { checkout, getMyOrders };
