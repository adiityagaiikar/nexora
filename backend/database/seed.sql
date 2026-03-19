-- backend/database/seed.sql
-- Author: Aditya Gaikar | Project: NEXORA
-- Run AFTER schema.sql:
-- psql -U postgres -d nexora_db -f backend/database/seed.sql

-- Seed demo users so reviews can reference real user IDs.
-- Password hash below is bcrypt for: password123
INSERT INTO users (name, email, password_hash, role)
VALUES
    ('Arjun Mehta', 'arjun@nexora.in', '$2a$10$B0aB5z4P0Qw2iZ2kN6fN3O0zA9.b7Yx8oD9w6P9xFQn3QvQf9QqjS', 'user'),
    ('Naina Kapoor', 'naina@nexora.in', '$2a$10$B0aB5z4P0Qw2iZ2kN6fN3O0zA9.b7Yx8oD9w6P9xFQn3QvQf9QqjS', 'user'),
    ('Kabir Rao', 'kabir@nexora.in', '$2a$10$B0aB5z4P0Qw2iZ2kN6fN3O0zA9.b7Yx8oD9w6P9xFQn3QvQf9QqjS', 'user'),
    ('Sara Iyer', 'sara@nexora.in', '$2a$10$B0aB5z4P0Qw2iZ2kN6fN3O0zA9.b7Yx8oD9w6P9xFQn3QvQf9QqjS', 'user')
ON CONFLICT (email) DO NOTHING;

INSERT INTO products (name, type, category, price_inr, stock_count, image_url, tag, specs)
VALUES
    ('PRO LYNX V2', 'Mice', 'Wireless Esports Mouse', 12999.00, 150, 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80', 'Flagship', '30K DPI · 4K Hz · 58g'),
    ('LYNX ULTRALIGHT', 'Mice', 'Tournament Edition Mouse', 10999.00, 200, 'https://images.unsplash.com/photo-1563297007-0686b7003af7?auto=format&fit=crop&w=800&q=80', '49g Weight', '26K DPI · 1K Hz · Honeycomb Shell'),
    ('ERGO PRIME', 'Mice', 'Ergonomic Studio Mouse', 9499.00, 120, 'https://images.unsplash.com/photo-1613141412501-9012977f1969?auto=format&fit=crop&w=800&q=80', NULL, '25K DPI · 6-Button · All-day comfort'),
    ('NEXUS TKL', 'Keyboards', 'Mechanical TKL Keyboard', 17999.00, 80, 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80', 'Best Seller', 'Linear Optical · Aluminum · Per-Key RGB'),
    ('NEXUS 60 PRO', 'Keyboards', '60% Optical Keyboard', 14999.00, 95, 'https://images.unsplash.com/photo-1595044426077-d36d9236d444?auto=format&fit=crop&w=800&q=80', 'Hot-Swappable', 'POM Plate · Gasket Mount · USB-C'),
    ('APEX LOW-PROFILE', 'Keyboards', 'Low-Profile Creator Board', 19999.00, 60, 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=800&q=80', 'New Release', 'Low Profile · Multi Device · Backlit'),
    ('AURA PRO WIRELESS', 'Audio', 'Spatial Audio Gaming Headset', 16999.00, 110, 'https://images.unsplash.com/photo-1612444530582-fc66183b16f7?auto=format&fit=crop&w=800&q=80', 'Lossless Audio', '2.4GHz · 30hr Battery · ANC'),
    ('AURA CORE', 'Audio', 'Wired Gaming Headset', 8999.00, 180, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80', NULL, '50mm Drivers · Virtual 7.1 Surround'),
    ('STUDIO IEMs', 'Audio', 'In-Ear Monitors', 11999.00, 75, 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80', 'Creator Choice', 'BA + DD Hybrid · Balanced Cable'),
    ('NOVA 27 QHD', 'Monitors', '27-inch QHD IPS Monitor', 32999.00, 45, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80', 'Best Value', '2560x1440 · 165Hz · 1ms'),
    ('NOVA 32 4K', 'Monitors', '32-inch 4K Creator Display', 54999.00, 28, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80', 'Creator Pick', '3840x2160 · 144Hz · USB-C'),
    ('NOVA 34 UW', 'Monitors', '34-inch Ultrawide IPS', 61999.00, 20, 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80', 'Immersive', '3440x1440 · 165Hz · HDR400'),
    ('AIRE BUDS PRO', 'Audio', 'ANC True Wireless Earbuds', 9999.00, 150, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80', 'ANC', 'ANC · 28hr Battery · IPX5'),
    ('AURA USB MIC', 'Audio', 'USB Condenser Microphone', 13999.00, 64, 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80', 'Streamer', 'Cardioid · 24-bit · USB-C'),
    ('AXIS PRO CHAIR', 'Chairs', 'Ergonomic Gaming Chair', 39999.00, 34, 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80', 'Premium', '4D Armrest · Lumbar · Recline 135'),
    ('AXIS AIR MESH', 'Chairs', 'Mesh Ergonomic Chair', 22999.00, 58, 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80', NULL, 'Breathable Mesh · Dynamic Lumbar'),
    ('ECLIPSE MAT XL', 'Accessories', 'Cordura Desk Mat', 3999.00, 260, 'https://images.unsplash.com/photo-1622614777592-80b6fc31b1e6?auto=format&fit=crop&w=800&q=80', 'Spill-Proof', '900x400mm · Anti-Fray'),
    ('TOWER DOCK PRO', 'Accessories', '12-in-1 USB-C Hub', 8499.00, 130, 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80', '4K HDMI', '100W PD · Dual 4K'),
    ('TITAN WRIST REST', 'Accessories', 'Cooling Gel Wrist Rest', 2499.00, 210, 'https://images.unsplash.com/photo-1588514125373-b26fc1e04cf9?auto=format&fit=crop&w=800&q=80', NULL, 'Memory Foam · Cooling Gel'),
    ('NEXORA CAM 4K', 'Accessories', '4K Streaming Webcam', 12499.00, 77, 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=80', '4K', '4K30 · HDR · Dual Mic'),
    ('LUMEN RGB BAR', 'Accessories', 'Ambient Light Bar', 5999.00, 140, 'https://images.unsplash.com/photo-1515378791036-0648a814c4a5?auto=format&fit=crop&w=800&q=80', 'Desk Glow', 'Sync RGB · USB Powered'),
    ('NEXUS NUMPAD', 'Keyboards', 'Wireless Mechanical Numpad', 6999.00, 88, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80', NULL, 'Bluetooth · Hot Swap · RGB')
ON CONFLICT DO NOTHING;

-- Seed reviews with real user and product references.
INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 5, 'Ridiculously responsive mouse. Main clicks feel instant in Valorant.', NOW() - INTERVAL '12 days'
FROM products p, users u
WHERE p.name = 'PRO LYNX V2' AND u.email = 'arjun@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 4, 'Ultra lightweight and easy to flick. Battery life could be better.', NOW() - INTERVAL '9 days'
FROM products p, users u
WHERE p.name = 'LYNX ULTRALIGHT' AND u.email = 'naina@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 5, 'The TKL sounds and feels premium. Stabilizers are surprisingly clean.', NOW() - INTERVAL '8 days'
FROM products p, users u
WHERE p.name = 'NEXUS TKL' AND u.email = 'kabir@nexora.in';

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 4, 'Great for long sessions, the ear cups are very comfortable.', NOW() - INTERVAL '7 days'
FROM products p, users u
WHERE p.name = 'AURA PRO WIRELESS' AND u.email = 'sara@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 5, 'Color accuracy is excellent and motion clarity is superb at 165Hz.', NOW() - INTERVAL '6 days'
FROM products p, users u
WHERE p.name = 'NOVA 27 QHD' AND u.email = 'arjun@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 4, 'Mic quality is crisp for Discord and game comms.', NOW() - INTERVAL '5 days'
FROM products p, users u
WHERE p.name = 'AURA USB MIC' AND u.email = 'naina@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 5, 'Build quality feels tank-like. Worth the premium.', NOW() - INTERVAL '4 days'
FROM products p, users u
WHERE p.name = 'AXIS PRO CHAIR' AND u.email = 'kabir@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 4, 'Soundstage is good and ANC is decent for commuting.', NOW() - INTERVAL '3 days'
FROM products p, users u
WHERE p.name = 'AIRE BUDS PRO' AND u.email = 'sara@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 5, 'Dock runs cool even with dual displays and charging.', NOW() - INTERVAL '2 days'
FROM products p, users u
WHERE p.name = 'TOWER DOCK PRO' AND u.email = 'arjun@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 4, 'Numpad pairs fast and the key feel is consistent.', NOW() - INTERVAL '1 day'
FROM products p, users u
WHERE p.name = 'NEXUS NUMPAD' AND u.email = 'naina@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 5, 'Super clean desk aesthetic and great value.', NOW() - INTERVAL '11 days'
FROM products p, users u
WHERE p.name = 'ECLIPSE MAT XL' AND u.email = 'kabir@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;

INSERT INTO reviews (product_id, user_id, rating, comment, created_at)
SELECT p.id, u.id, 4, 'The 4K stream quality is sharp and autofocus is stable.', NOW() - INTERVAL '10 days'
FROM products p, users u
WHERE p.name = 'NEXORA CAM 4K' AND u.email = 'sara@nexora.in'
ON CONFLICT (product_id, user_id) DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = EXCLUDED.created_at;
