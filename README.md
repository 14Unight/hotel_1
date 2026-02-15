# 🏨 Aurum Palace - Luxury Hotel Website

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" alt="Status">
  <img src="https://img.shields.io/badge/React-18.2+-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/MariaDB-10.11-003545?style=for-the-badge&logo=mariadb" alt="MariaDB">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="License">
</p>

> A premium luxury hotel website built with React, Node.js, and MariaDB. This project showcases a high-end digital experience for a fictional 5-star luxury hotel.

---

## ✨ Features

### Frontend Features
- **Modern React Architecture** - React 18 with Vite for lightning-fast builds
- **Luxury Design System** - Custom gold & dark theme with premium typography
- **100+ Custom SVG Icons** - Hand-crafted icon system (thin stroke style)
- **Smooth Animations** - Framer Motion for page transitions and micro-interactions
- **Responsive Design** - Mobile-first approach with fluid typography
- **Splash Screen Loader** - Animated 5-second intro with logo draw animation
- **Custom Form Validation** - Real-time validation with beautiful error messages
- **Multi-step Booking Flow** - Smooth tab transitions between booking steps

### Backend Features
- **RESTful API** - Complete CRUD operations for rooms, bookings, and more
- **MariaDB Integration** - Production-ready database with seeded data
- **Security** - Helmet, CORS, rate limiting
- **Contact Form** - With email validation and storage
- **Newsletter Subscription** - Subscriber management

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 18, Vite, React Router v6 |
| **Styling** | CSS Modules, Custom Properties |
| **Animations** | Framer Motion |
| **Icons** | Custom SVG Icon System |
| **Forms** | Custom validation with animated feedback |
| **Backend** | Node.js, Express.js |
| **Database** | MariaDB |
| **Development** | ESLint, Prettier |

---

## 📁 Project Structure

```
luxury-hotel/
├── client/                    # React Frontend
│   ├── public/
│   │   ├── fonts/            # Playfair Display, Cormorant Garamond, Montserrat
│   │   ├── images/            # Optimized images
│   │   └── favicon.svg        # Custom favicon
│   └── src/
│       ├── components/
│       │   ├── common/        # Button, Input, Loader, Tabs, PageLoader
│       │   ├── layout/         # Header, Footer, Layout
│       │   ├── sections/       # Page sections
│       │   └── icons/          # SVG Icon System (100+ icons)
│       ├── pages/              # 11 route pages
│       ├── styles/             # Global styles, variables
│       ├── hooks/              # Custom React hooks
│       ├── context/            # React Context providers
│       ├── services/           # API services
│       └── utils/              # Utility functions
│
├── server/                    # Node.js Backend
│   ├── src/
│   │   ├── config/            # Database configuration
│   │   ├── controllers/       # Route controllers
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Express middleware
│   │   ├── services/          # Business logic
│   │   └── utils/             # Utilities
│   ├── database.sql           # MariaDB schema + seed data
│   └── server.js              # Express app entry point
│
├── package.json               # Root package.json (workspaces)
└── README.md                  # This file
```

---

## 🚀 Getting Started

### Prerequisites

| Software | Version |
|----------|---------|
| Node.js | 18+ |
| npm | 9+ |
| MariaDB | 10.6+ |

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/aurum-palace.git
   cd aurum-palace
   ```

2. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../server
   npm install
   ```

### Database Setup

1. **Create the database**
   ```bash
   # Login to MariaDB
   mysql -u root -p
   
   # Run the schema
   SOURCE path/to/luxury-hotel/server/database.sql;
   ```

2. **Configure environment variables**
   ```bash
   cd server
   cp .env.example .env
   
   # Edit .env with your database credentials
   ```

Example `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=aurum_palace
PORT=5000
```

### Running the Application

**Development Mode (both client and server)**

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

The frontend will be available at `http://localhost:5173`

**Production Build**

```bash
# Build frontend
cd client
npm run build

# Start production server
cd ../server
npm start
```

---

## 📱 Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, rooms preview, dining, spa, testimonials |
| `/rooms` | Rooms | Filterable room listing |
| `/rooms/:slug` | Room Detail | Full room info with amenities |
| `/dining` | Dining | Restaurants & bars |
| `/spa` | Spa & Wellness | Treatments and packages |
| `/gallery` | Gallery | Photo gallery with filters |
| `/about` | About | History, team, awards |
| `/contact` | Contact | Contact form with validation |
| `/booking` | Booking | Multi-step booking flow |
| `/booking/confirmation` | Confirmation | Booking success page |
| `*` | 404 | Not found page |

---

## 🎨 Design System

### Color Palette

```css
:root {
  /* Primary — Gold */
  --gold-500: #C5A054;    /* Main gold */
  --gold-600: #B8860B;    /* Dark gold */
  
  /* Neutral — Dark Luxury */
  --black: #0A0A0A;
  --charcoal: #1A1A1A;
  --dark-gray: #2D2D2D;
  --medium-gray: #6B6B6B;
  --light-gray: #A8A8A8;
  --cream: #FAF7F2;
  --white: #FFFFFF;
}
```

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Playfair Display | 72px | 300 |
| H2 | Playfair Display | 48px | 400 |
| H3 | Cormorant Garamond | 32px | 500 |
| Body | Montserrat | 16px | 300 |
| Button | Montserrat | 14px | 500 |

### Animation Tokens

```css
--transition-fast: 150ms ease;
--transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 600ms cubic-bezier(0.16, 1, 0.3, 1);
--transition-luxury: 800ms cubic-bezier(0.76, 0, 0.24, 1);
```

---

## 🔌 API Endpoints

### Rooms
```
GET    /api/rooms              # List all rooms
GET    /api/rooms/:slug        # Get room details
GET    /api/rooms/featured    # Get featured rooms
```

### Bookings
```
POST   /api/bookings          # Create booking
GET    /api/bookings/:id      # Get booking by confirmation
POST   /api/bookings/check    # Check availability
```

### Other
```
GET    /api/dining             # List restaurants
GET    /api/spa/treatments    # List spa treatments
POST   /api/contact           # Submit contact form
POST   /api/newsletter        # Subscribe to newsletter
GET    /api/health            # Health check
```

---

## 🧩 Components

### Common Components
- **Button** - Primary, secondary, outline, ghost variants
- **Input** - Custom input with floating label & validation
- **Loader** - Loading spinner
- **PageLoader** - Splash screen with logo animation
- **Tabs** - Smooth tab transitions

### Layout Components
- **Header** - Navigation with mobile menu
- **Footer** - Links, contact info, social media

### Icon System
100+ custom SVG icons in categories:
- Navigation (menu, arrows, chevrons)
- UI Elements (star, heart, calendar, clock)
- Room Amenities (bed, bath, wifi, tv)
- Hotel Facilities (pool, spa, gym, restaurant)
- Dining (utensils, wine-glass, chef-hat)
- Social Media (instagram, facebook, tripadvisor)
- Decorative (ornaments, dividers, quotes)

---

## 🔧 Available Scripts

### Client
```bash
npm run dev      # Start development server
npm run build    # Production build
npm run preview  # Preview production build
```

### Server
```bash
npm start        # Start production server
npm run dev      # Start with hot reload
```

---

## 📄 Database Schema

### Tables
- **rooms** - Hotel rooms with pricing, amenities, images
- **bookings** - Guest bookings with status tracking
- **reviews** - Guest reviews and ratings
- **restaurants** - Dining venues
- **spa_treatments** - Spa services
- **contact_messages** - Contact form submissions
- **newsletter_subscribers** - Newsletter emails

Seed data includes 5 rooms, 3 restaurants, 5 spa treatments, and 6 reviews.

---

## 🎯 Roadmap

- [ ] Add authentication for admin panel
- [ ] Implement payment integration (Stripe)
- [ ] Add email notifications
- [ ] Implement real-time availability
- [ ] Add multi-language support
- [ ] Implement blog/press section
- [ ] Add virtual room tours (360°)
- [ ] Integrate with booking engines

---

## 📝 License

This project is for demonstration purposes. The hotel "Aurum Palace" is fictional.

MIT License - feel free to use this as a template for your own projects.

---

## 🙏 Acknowledgments

- Fonts: [Google Fonts](https://fonts.google.com) (Playfair Display, Cormorant Garamond, Montserrat)
- Icons: Custom designed (Feather Icons style)
- Inspiration: Four Seasons, Ritz-Carlton, Aman Resorts

---

<p align="center">
  <strong>AURUM PALACE</strong><br>
  Luxury Redefined
</p>
