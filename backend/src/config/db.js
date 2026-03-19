// backend/src/config/db.js
// Author: Aditya Gaikar | Project: NEXORA
// Sets up a PostgreSQL connection pool using environment variables.
// Using a Pool (not a single Client) is best practice for Express apps —
// it automatically manages multiple concurrent DB connections.

const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host:     process.env.DB_HOST,
    port:     parseInt(process.env.DB_PORT, 10),
    database: process.env.DB_NAME,
});

// Test the connection on startup and log the result.
pool.connect((err, client, release) => {
    if (err) {
        console.error('❌  PostgreSQL connection error:', err.message);
    } else {
        console.log('✅  PostgreSQL connected to database:', process.env.DB_NAME);
        release(); // Return the test client back to the pool immediately.
    }
});

module.exports = pool;
