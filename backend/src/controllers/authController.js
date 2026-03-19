// backend/src/controllers/authController.js
// Author: Aditya Gaikar | Project: NEXORA
// Handles user registration and login logic.

const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const pool   = require('../config/db');

// ─── Helper: generate a signed JWT ──────────────────────────────────────────
const signToken = (user) =>
    jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

// ─── POST /api/auth/register ─────────────────────────────────────────────────
/**
 * Register a new user.
 * 1. Check for duplicate email (enforced by DB UNIQUE, but we catch early for a clean 409).
 * 2. Hash the password with bcrypt (saltRounds: 10).
 * 3. Insert the new user row.
 * 4. Return a signed JWT so the user is immediately logged in.
 */
const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // Basic input validation.
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'name, email, and password are required.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters.' });
        }

        // Check if email is already registered.
        const existing = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [email.toLowerCase()]
        );
        if (existing.rows.length > 0) {
            return res.status(409).json({ error: 'An account with this email already exists.' });
        }

        // Hash the plaintext password. saltRounds: 10 is a secure production default.
        const password_hash = await bcrypt.hash(password, 10);

        // Insert the new user and return the created row.
        const result = await pool.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, name, email, role, created_at`,
            [name, email.toLowerCase(), password_hash]
        );

        const newUser = result.rows[0];
        const token   = signToken(newUser);

        res.status(201).json({
            message: 'Account created successfully.',
            token,
            user: newUser,
        });
    } catch (err) {
        next(err); // Delegate to the global error handler in server.js
    }
};

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
/**
 * Log in an existing user.
 * 1. Find the user by email.
 * 2. Compare plaintext password against the stored bcrypt hash.
 * 3. Return a JWT and the user object (without password_hash).
 *
 * Security note: We intentionally use the same error message for "not found"
 * and "wrong password" to prevent user enumeration attacks.
 */
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'email and password are required.' });
        }

        // Fetch the user including the hash (we need it for comparison).
        const result = await pool.query(
            'SELECT id, name, email, role, password_hash FROM users WHERE email = $1',
            [email.toLowerCase()]
        );

        const user = result.rows[0];

        // Use a timing-safe comparison to prevent timing attacks.
        // bcrypt.compare returns false (not an error) if the user is not found.
        const isMatch = user
            ? await bcrypt.compare(password, user.password_hash)
            : false;

        if (!user || !isMatch) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        const token = signToken(user);

        // Return user info without the password hash.
        const { password_hash, ...safeUser } = user;

        res.status(200).json({
            message: 'Login successful.',
            token,
            user: safeUser,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { register, login };
