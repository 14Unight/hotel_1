import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mariadb from 'mariadb';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// MariaDB Connection Pool
const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'aurum_palace',
  connectionLimit: 5
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Database helper function
async function query(sql, params = []) {
  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query(sql, params);
    return result;
  } catch (err) {
    console.error('Database error:', err);
    throw err;
  } finally {
    if (conn) conn.release();
  }
}

// ===============================
// ROOMS ROUTES
// ===============================

// Get all rooms
app.get('/api/rooms', async (req, res) => {
  try {
    const rooms = await query(`
      SELECT id, name, slug, category, short_description as description, 
             price_base as price, capacity_adults as adults, capacity_children as children,
             size_sqm as size, floor, view, bed_type, rating, review_count, is_featured
      FROM rooms WHERE is_available = TRUE
    `);
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching rooms' });
  }
});

// Get featured rooms
app.get('/api/rooms/featured', async (req, res) => {
  try {
    const rooms = await query(`
      SELECT id, name, slug, category, short_description as description,
             price_base as price, rating, review_count
      FROM rooms WHERE is_featured = TRUE AND is_available = TRUE
      LIMIT 3
    `);
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching featured rooms' });
  }
});

// Get single room by slug
app.get('/api/rooms/:slug', async (req, res) => {
  try {
    const rooms = await query(`
      SELECT id, name, slug, category, description, short_description,
             price_base as price, currency, capacity_adults as adults, 
             capacity_children as children, size_sqm as size, floor, view, 
             bed_type, amenities, features, rating, review_count
      FROM rooms WHERE slug = ? AND is_available = TRUE
    `, [req.params.slug]);
    
    if (rooms.length === 0) {
      return res.status(404).json({ message: 'Room not found' });
    }
    
    // Parse JSON fields
    const room = rooms[0];
    if (room.amenities) room.amenities = JSON.parse(room.amenities);
    if (room.features) room.features = JSON.parse(room.features);
    
    res.json(room);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching room' });
  }
});

// ===============================
// BOOKINGS ROUTES
// ===============================

// Create booking
app.post('/api/bookings', async (req, res) => {
  const {
    roomId, firstName, lastName, email, phone, country,
    checkIn, checkOut, adults, children, specialRequests
  } = req.body;
  
  try {
    // Get room price
    const rooms = await query('SELECT price_base FROM rooms WHERE id = ?', [roomId]);
    if (rooms.length === 0) {
      return res.status(404).json({ message: 'Room not found' });
    }
    
    // Calculate nights and total price
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    const pricePerNight = rooms[0].price_base;
    const totalPrice = nights * pricePerNight;
    
    // Generate confirmation number
    const confirmationNumber = `APH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    
    // Insert booking
    const result = await query(`
      INSERT INTO bookings (
        confirmation_number, room_id, guest_first_name, guest_last_name,
        guest_email, guest_phone, guest_country, check_in, check_out,
        nights, adults, children, special_requests, total_price, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')
    `, [
      confirmationNumber, roomId, firstName, lastName, email, phone, country,
      checkIn, checkOut, nights, adults || 1, children || 0, specialRequests, totalPrice
    ]);
    
    res.status(201).json({
      id: result.insertId,
      confirmationNumber,
      totalPrice,
      nights,
      status: 'confirmed'
    });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ message: 'Error creating booking' });
  }
});

// Get booking by confirmation number
app.get('/api/bookings/:confirmation', async (req, res) => {
  try {
    const bookings = await query(`
      SELECT b.*, r.name as room_name, r.slug as room_slug
      FROM bookings b
      JOIN rooms r ON b.room_id = r.id
      WHERE b.confirmation_number = ?
    `, [req.params.confirmation]);
    
    if (bookings.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    // Parse JSON fields
    const booking = bookings[0];
    if (booking.extras) booking.extras = JSON.parse(booking.extras);
    
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching booking' });
  }
});

// Check room availability
app.post('/api/bookings/check', async (req, res) => {
  const { roomId, checkIn, checkOut } = req.body;
  
  try {
    const bookings = await query(`
      SELECT COUNT(*) as count FROM bookings
      WHERE room_id = ? AND status IN ('confirmed', 'pending')
      AND (
        (check_in <= ? AND check_out >= ?)
      )
    `, [roomId, checkOut, checkIn]);
    
    const isAvailable = bookings[0].count === 0;
    res.json({ available: isAvailable });
  } catch (err) {
    res.status(500).json({ message: 'Error checking availability' });
  }
});

// ===============================
// REVIEWS ROUTES
// ===============================

// Get reviews for a room
app.get('/api/reviews/room/:roomId', async (req, res) => {
  try {
    const reviews = await query(`
      SELECT guest_name, guest_country, rating, title, comment, created_at
      FROM reviews
      WHERE room_id = ? AND is_published = TRUE
      ORDER BY created_at DESC
    `, [req.params.roomId]);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching reviews' });
  }
});

// ===============================
// DINING ROUTES
// ===============================

app.get('/api/dining', async (req, res) => {
  try {
    const restaurants = await query(`
      SELECT id, name, slug, cuisine_type, description, hours, dress_code, price_range
      FROM restaurants
    `);
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching restaurants' });
  }
});

// ===============================
// SPA ROUTES
// ===============================

app.get('/api/spa/treatments', async (req, res) => {
  try {
    const treatments = await query(`
      SELECT id, name, slug, category, description, duration_minutes, price
      FROM spa_treatments
      ORDER BY price ASC
    `);
    res.json(treatments);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching treatments' });
  }
});

// ===============================
// CONTACT ROUTES
// ===============================

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  
  try {
    await query(`
      INSERT INTO contact_messages (name, email, phone, subject, message)
      VALUES (?, ?, ?, ?, ?)
    `, [name, email, phone, subject, message]);
    
    res.json({ message: 'Message sent successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error sending message' });
  }
});

app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body;
  
  try {
    await query(`
      INSERT INTO newsletter_subscribers (email)
      VALUES (?)
      ON DUPLICATE KEY UPDATE is_active = TRUE, unsubscribed_at = NULL
    `, [email]);
    
    res.json({ message: 'Subscribed successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error subscribing' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Database: ${process.env.DB_NAME || 'aurum_palace'}`);
});
