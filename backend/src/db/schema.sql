-- ==============================================================================
-- SHAD (Bangladesh Food Price Comparison - Trivago for Food Delivery)
-- PostgreSQL Database Schema
-- ==============================================================================

-- 1. Users Table (Supports Regular Foodies and Platform Admins)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(30) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    phone VARCHAR(30),
    default_location VARCHAR(120) DEFAULT 'Dhanmondi, Dhaka',
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Restaurants / Vendors Table (Bangladeshi Vendors across Pathao, Foodi, Foodpanda)
CREATE TABLE IF NOT EXISTS restaurants (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    cuisine VARCHAR(150) NOT NULL,
    rating NUMERIC(3,1) DEFAULT 4.5,
    reviews_count VARCHAR(20) DEFAULT '1.0k',
    logo_url TEXT,
    address TEXT,
    locations TEXT[] DEFAULT ARRAY['Dhanmondi, Dhaka', 'Gulshan 1, Dhaka', 'Banani, Dhaka'],
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2.1 Restaurant Branches / Outlets Table (Outlets in Dhanmondi, Banani, Gulshan, Uttara, etc.)
CREATE TABLE IF NOT EXISTS restaurant_branches (
    id SERIAL PRIMARY KEY,
    restaurant_id INTEGER NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    name VARCHAR(120) NOT NULL,
    area VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    latitude NUMERIC(10, 6) NOT NULL,
    longitude NUMERIC(10, 6) NOT NULL,
    phone VARCHAR(40),
    opening_hours VARCHAR(100) DEFAULT '11:00 AM - 11:00 PM',
    is_open BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Food Items Table
CREATE TABLE IF NOT EXISTS food_items (
    id SERIAL PRIMARY KEY,
    restaurant_id INTEGER NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    name VARCHAR(160) NOT NULL,
    category VARCHAR(60) NOT NULL,
    description TEXT,
    rating NUMERIC(3,1) DEFAULT 4.6,
    reviews_count VARCHAR(20) DEFAULT '500',
    is_popular BOOLEAN DEFAULT FALSE,
    is_veg BOOLEAN DEFAULT FALSE,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Platform Listings (Foodpanda, Pathao Food, Foodi real-time pricing & delivery fees)
CREATE TABLE IF NOT EXISTS platform_listings (
    id SERIAL PRIMARY KEY,
    food_item_id INTEGER NOT NULL REFERENCES food_items(id) ON DELETE CASCADE,
    platform_name VARCHAR(50) NOT NULL CHECK (platform_name IN ('Pathao Food', 'foodpanda', 'Foodi')),
    item_price NUMERIC(10,2) NOT NULL,
    delivery_fee NUMERIC(10,2) NOT NULL,
    platform_fee NUMERIC(10,2) DEFAULT 0.00,
    eta VARCHAR(40) NOT NULL,
    url TEXT NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    discount_label VARCHAR(80),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_food_platform UNIQUE (food_item_id, platform_name)
);

-- 5. Coupons & Promo Codes (Active vouchers for Pathao Food, Foodpanda, Foodi)
CREATE TABLE IF NOT EXISTS coupons (
    id SERIAL PRIMARY KEY,
    platform_name VARCHAR(50) NOT NULL,
    code VARCHAR(60) NOT NULL,
    discount_type VARCHAR(30) NOT NULL CHECK (discount_type IN ('percentage', 'fixed', 'free_delivery')),
    discount_value NUMERIC(10,2) NOT NULL,
    min_order NUMERIC(10,2) DEFAULT 0.00,
    max_discount NUMERIC(10,2),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    expires_at VARCHAR(60),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. User Favorites / Saved Items
CREATE TABLE IF NOT EXISTS favorites (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    food_item_id INTEGER NOT NULL REFERENCES food_items(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_user_favorite UNIQUE (user_id, food_item_id)
);

-- 7. Price Alerts (Trivago-style alert when total price drops below target)
CREATE TABLE IF NOT EXISTS price_alerts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    food_item_id INTEGER NOT NULL REFERENCES food_items(id) ON DELETE CASCADE,
    target_price NUMERIC(10,2) NOT NULL,
    preferred_platform VARCHAR(50) DEFAULT 'Any',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Platform Sync Log (Tracking live scrapes / data synchronization)
CREATE TABLE IF NOT EXISTS sync_history (
    id SERIAL PRIMARY KEY,
    platform_name VARCHAR(50) NOT NULL,
    status VARCHAR(30) NOT NULL,
    items_synced INTEGER DEFAULT 0,
    message TEXT,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for lightning fast searching and filtering
CREATE INDEX IF NOT EXISTS idx_food_items_category ON food_items(category);
CREATE INDEX IF NOT EXISTS idx_food_items_name ON food_items(name);
CREATE INDEX IF NOT EXISTS idx_platform_listings_food ON platform_listings(food_item_id);
CREATE INDEX IF NOT EXISTS idx_coupons_platform ON coupons(platform_name);
