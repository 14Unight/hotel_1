-- ========================================
-- AURUM PALACE - MariaDB Database Schema
-- ========================================

-- Create database
CREATE DATABASE IF NOT EXISTS aurum_palace CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE aurum_palace;

-- ========================================
-- ROOMS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    category ENUM('deluxe', 'suite', 'presidential', 'penthouse') NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    images JSON,
    price_base DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    capacity_adults INT DEFAULT 2,
    capacity_children INT DEFAULT 0,
    size_sqm INT,
    floor INT,
    view ENUM('ocean', 'city', 'garden', 'pool', 'panoramic'),
    bed_type VARCHAR(50),
    amenities JSON,
    features JSON,
    rating DECIMAL(3, 2) DEFAULT 0,
    review_count INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    is_available BOOLEAN DEFAULT TRUE,
    floor_plan VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_category (category),
    INDEX idx_price (price_base)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- BOOKINGS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    confirmation_number VARCHAR(50) NOT NULL UNIQUE,
    room_id INT NOT NULL,
    guest_first_name VARCHAR(100) NOT NULL,
    guest_last_name VARCHAR(100) NOT NULL,
    guest_email VARCHAR(255) NOT NULL,
    guest_phone VARCHAR(50),
    guest_country VARCHAR(100),
    special_requests TEXT,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    nights INT NOT NULL,
    adults INT DEFAULT 1,
    children INT DEFAULT 0,
    extras JSON,
    total_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
    payment_status ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    INDEX idx_confirmation (confirmation_number),
    INDEX idx_status (status),
    INDEX idx_checkin (check_in),
    INDEX idx_checkout (check_out)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- REVIEWS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_id INT NOT NULL,
    guest_name VARCHAR(255) NOT NULL,
    guest_country VARCHAR(100),
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    INDEX idx_room (room_id),
    INDEX idx_rating (rating)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- DINING TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS restaurants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    cuisine_type VARCHAR(100),
    description TEXT,
    hours VARCHAR(255),
    dress_code VARCHAR(100),
    price_range ENUM('$$', '$$$', '$$$$'),
    is_featured BOOLEAN DEFAULT FALSE,
    image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- SPA TREATMENTS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS spa_treatments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    category ENUM('massage', 'facial', 'body', 'package') NOT NULL,
    description TEXT,
    duration_minutes INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    image VARCHAR(500),
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- CONTACT MESSAGES TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(255),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_is_read (is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- NEWSLETTER SUBSCRIPTIONS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- SEED DATA - ROOMS
-- ========================================
INSERT INTO rooms (name, slug, category, description, short_description, price_base, capacity_adults, capacity_children, size_sqm, floor, view, bed_type, amenities, is_featured, rating, review_count) VALUES
('Deluxe Ocean View', 'deluxe-ocean-view', 'deluxe', 'Experience unparalleled luxury in our Deluxe Ocean View rooms, featuring floor-to-ceiling windows with breathtaking panoramic views of the ocean. Each room is elegantly furnished with premium amenities.', 'Elegant room with ocean views', 450, 2, 1, 45, 3, 'ocean', 'King', JSON_ARRAY('wifi', 'tv', 'minibar', 'safe', 'coffee-machine', 'balcony'), TRUE, 4.8, 124),
('Premier Garden Suite', 'premier-garden-suite', 'suite', 'Spacious suite overlooking our lush tropical gardens. Features a separate living area, marble bathroom, and private terrace.', 'Spacious suite with garden views', 650, 2, 2, 65, 2, 'garden', 'King', JSON_ARRAY('wifi', 'tv', 'minibar', 'safe', 'coffee-machine', 'balcony', 'bathrobes'), TRUE, 4.9, 89),
('Executive Suite', 'executive-suite', 'suite', 'Designed for the discerning traveler, our Executive Suite offers panoramic ocean views, dedicated workspace, and exclusive lounge access.', 'Luxury suite with ocean views', 750, 2, 1, 75, 5, 'ocean', 'King', JSON_ARRAY('wifi', 'tv', 'minibar', 'safe', 'coffee-machine', 'balcony', 'bathrobes', 'room-service'), TRUE, 4.9, 67),
('Presidential Suite', 'presidential-suite', 'presidential', 'The pinnacle of luxury accommodation. Featuring a grand piano, private chef kitchen, butler service, and 180-degree ocean views.', 'Ultimate luxury suite', 1500, 4, 2, 150, 8, 'ocean', 'King', JSON_ARRAY('wifi', 'tv', 'minibar', 'safe', 'coffee-machine', 'balcony', 'bathrobes', 'room-service', 'butler'), TRUE, 5.0, 23),
('Royal Penthouse', 'royal-penthouse', 'penthouse', 'Our most exclusive accommodation. Spanning the entire top floor with private rooftop terrace, infinity pool, and dedicated concierge.', 'The ultimate in luxury living', 2500, 6, 3, 200, 10, 'panoramic', 'King', JSON_ARRAY('wifi', 'tv', 'minibar', 'safe', 'coffee-machine', 'balcony', 'bathrobes', 'room-service', 'butler', 'private-pool'), TRUE, 5.0, 12);

-- ========================================
-- SEED DATA - RESTAURANTS
-- ========================================
INSERT INTO restaurants (name, slug, cuisine_type, description, hours, dress_code, price_range, is_featured) VALUES
('La Maison Dorée', 'la-maison-doree', 'French', 'Michelin-starred fine dining experience showcasing contemporary French cuisine with seasonal ingredients.', '7:00 PM - 11:00 PM', 'Smart Elegant', '$$$$', TRUE),
('Sakura', 'sakura', 'Japanese', 'Contemporary Japanese omakase experience featuring fresh ingredients flown in daily from Tsukiji Market.', '6:00 PM - 10:30 PM', 'Smart Casual', '$$$$', TRUE),
('The Golden Grill', 'the-golden-grill', 'Mediterranean', 'Ocean-to-table seafood restaurant offering the finest Mediterranean cuisine with stunning views.', '12:00 PM - 10:00 PM', 'Casual Elegant', '$$$', TRUE);

-- ========================================
-- SEED DATA - SPA TREATMENTS
-- ========================================
INSERT INTO spa_treatments (name, slug, category, description, duration_minutes, price, is_featured) VALUES
('Signature Gold Massage', 'signature-gold-massage', 'massage', 'Our signature treatment using 24k gold-infused oil for radiant skin and deep relaxation.', 90, 350, TRUE),
('Deep Tissue Massage', 'deep-tissue-massage', 'massage', 'Therapeutic massage targeting deep muscle layers for ultimate relief.', 60, 220, FALSE),
('Royal Facial', 'royal-facial', 'facial', 'Rejuvenating facial with 24k gold and collagen for ageless beauty.', 75, 280, TRUE),
('Hot Stone Therapy', 'hot-stone-therapy', 'massage', 'Heated volcanic stones melt away tension and restore balance.', 75, 250, FALSE),
('Aromatherapy Journey', 'aromatherapy-journey', 'massage', 'Sensory journey using essential oils to restore mind-body harmony.', 60, 195, FALSE);

-- ========================================
-- SEED DATA - REVIEWS
-- ========================================
INSERT INTO reviews (room_id, guest_name, guest_country, rating, title, comment) VALUES
(1, 'Alexandra Chen', 'Singapore', 5, 'Absolutely Stunning Views', 'The ocean view from our room was breathtaking. Woke up to the sound of waves every morning.'),
(1, 'James Wellington', 'United Kingdom', 5, 'Perfect Getaway', 'Impeccable service and beautiful accommodations. Will definitely return.'),
(2, 'Marie Dubois', 'France', 4, 'Peaceful Retreat', 'The garden suite was serene and well-appointed. Staff was incredibly attentive.'),
(3, 'Michael Torres', 'USA', 5, 'Executive Excellence', 'Perfect for business travelers. The workspace was excellent and the lounge access was a nice touch.'),
(4, 'Elizabeth H.', 'Canada', 5, 'Once in a Lifetime', 'The presidential suite exceeded all expectations. The butler service was impeccable.'),
(5, 'Richard K.', 'Germany', 5, 'Ultimate Luxury', 'The penthouse experience is unmatched. Private terrace with infinity pool was incredible.');
