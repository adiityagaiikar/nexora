-- backend/database/schema.sql
-- Author: Aditya Gaikar | Project: NEXORA
-- Run this file ONCE to initialize the database schema.
-- Usage: psql -U postgres -d nexora_db -f backend/database/schema.sql

-- Enable the uuid-ossp extension to generate UUIDs natively in PostgreSQL.
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── USERS ──────────────────────────────────────────────────────────────────
-- Stores registered customer and admin accounts.
CREATE TABLE IF NOT EXISTS users (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name          VARCHAR(100)        NOT NULL,
    email         VARCHAR(255)        NOT NULL UNIQUE,   -- Enforced unique at DB level
    password_hash TEXT                NOT NULL,          -- bcrypt hash, never plaintext
    role          VARCHAR(20)         NOT NULL DEFAULT 'user',  -- 'user' | 'admin'
    created_at    TIMESTAMPTZ         NOT NULL DEFAULT NOW()
);

-- Index on email for fast lookups during login.
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ─── PRODUCTS ───────────────────────────────────────────────────────────────
-- The hardware catalog. stock_count is decremented atomically on checkout.
CREATE TABLE IF NOT EXISTS products (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name          VARCHAR(150)        NOT NULL,
    type          VARCHAR(50)         NOT NULL,          -- e.g. 'Mice', 'Keyboards'
    category      VARCHAR(100)        NOT NULL,          -- e.g. 'Wireless Esports Mouse'
    price_inr     NUMERIC(10, 2)      NOT NULL CHECK (price_inr >= 0),
    stock_count   INTEGER             NOT NULL DEFAULT 0 CHECK (stock_count >= 0),
    image_url     TEXT,
    tag           VARCHAR(50),                           -- e.g. 'Flagship', 'New'
    specs         VARCHAR(200),                          -- Short spec summary
    created_at    TIMESTAMPTZ         NOT NULL DEFAULT NOW()
);

-- ─── ORDERS ─────────────────────────────────────────────────────────────────
-- One order per checkout action. Belongs to a user.
CREATE TABLE IF NOT EXISTS orders (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id       UUID                NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total_amount  NUMERIC(12, 2)      NOT NULL CHECK (total_amount >= 0),
    status        VARCHAR(30)         NOT NULL DEFAULT 'pending',  -- pending | processing | shipped | delivered
    created_at    TIMESTAMPTZ         NOT NULL DEFAULT NOW()
);

-- Index for efficiently fetching all orders for a given user.
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);

-- ─── ORDER ITEMS ────────────────────────────────────────────────────────────
-- Line items within an order. price_at_purchase is snapshotted at transaction
-- time so future product price changes don't corrupt order history.
CREATE TABLE IF NOT EXISTS order_items (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id          UUID             NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id        UUID             NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity          INTEGER          NOT NULL CHECK (quantity > 0),
    price_at_purchase NUMERIC(10, 2)   NOT NULL CHECK (price_at_purchase >= 0)
);

-- Index for quickly fetching all items within a given order.
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- ─── REVIEWS ────────────────────────────────────────────────────────────────
-- Product reviews authored by authenticated users.
CREATE TABLE IF NOT EXISTS reviews (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id    UUID         NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id       UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating        INTEGER      NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment       TEXT         NOT NULL,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    UNIQUE(product_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON reviews(user_id);
