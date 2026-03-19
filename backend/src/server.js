// backend/src/server.js
// Author: Aditya Gaikar | Project: NEXORA
// Main Express application entry point.

const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Route imports
const authRoutes    = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes   = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────

// CORS: Allow requests from the Vite dev server only.
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));

// Parse incoming JSON request bodies.
app.use(express.json());

// ─── ROUTES ──────────────────────────────────────────────────────────────────

app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', message: 'NEXORA API is running.' });
});

app.use('/api/auth',     authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders',   orderRoutes);

// ─── 404 HANDLER ─────────────────────────────────────────────────────────────

app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found.' });
});

// ─── GLOBAL ERROR HANDLER ────────────────────────────────────────────────────
// Express recognises a 4-argument function as an error handler.
// Any controller that calls next(err) will land here.
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
    console.error('🔥 Unhandled Error:', err.message);
    const status = err.status || err.statusCode || 500;
    res.status(status).json({
        error: err.message || 'Internal Server Error',
    });
});

// ─── START ───────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
    console.log(`🚀  NEXORA API listening on http://localhost:${PORT}`);
});
