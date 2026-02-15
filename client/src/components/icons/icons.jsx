/**
 * ========================================
 * SVG Icon Registry
 * All icons use 24x24 viewBox, stroke style
 * ========================================
 */

/**
 * Creates a single path element
 */
const path = (d, extraProps = {}) => (
  <path d={d} {...extraProps} />
);

/**
 * Creates multiple path elements
 */
const paths = (...pathElements) => pathElements;

/**
 * Icon paths registry
 * Format: { [iconName]: { paths, viewBox, label, fill } }
 */
export const iconPaths = {
  // ===============================
  // Navigation Icons
  // ===============================
  menu: {
    label: 'Menu',
    paths: path('M3 12h18M3 6h18M3 18h18'),
  },
  close: {
    label: 'Close',
    paths: path('M18 6L6 18M6 6l12 12'),
  },
  'arrow-right': {
    label: 'Arrow Right',
    paths: path('M5 12h14M12 5l7 7-7 7'),
  },
  'arrow-left': {
    label: 'Arrow Left',
    paths: path('M19 12H5M12 19l-7-7 7-7'),
  },
  'arrow-up': {
    label: 'Arrow Up',
    paths: path('M12 19V5M5 12l7-7 7 7'),
  },
  'arrow-down': {
    label: 'Arrow Down',
    paths: path('M12 5v14M19 12l-7 7-7-7'),
  },
  'chevron-down': {
    label: 'Chevron Down',
    paths: path('M6 9l6 6 6-6'),
  },
  'chevron-right': {
    label: 'Chevron Right',
    paths: path('M9 18l6-6-6-6'),
  },
  'chevron-left': {
    label: 'Chevron Left',
    paths: path('M15 18l-6-6 6-6'),
  },
  'external-link': {
    label: 'External Link',
    paths: path('M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3'),
  },
  search: {
    label: 'Search',
    paths: path('M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'),
  },
  home: {
    label: 'Home',
    paths: path('M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10'),
  },
  back: {
    label: 'Back',
    paths: path('M19 12H5M12 19l-7-7 7-7'),
  },

  // ===============================
  // UI Elements
  // ===============================
  star: {
    label: 'Star',
    paths: path('M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'),
  },
  'star-filled': {
    label: 'Star Filled',
    fill: 'currentColor',
    paths: path('M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'),
  },
  heart: {
    label: 'Heart',
    paths: path('M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z'),
  },
  'heart-filled': {
    label: 'Heart Filled',
    fill: 'currentColor',
    paths: path('M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z'),
  },
  share: {
    label: 'Share',
    paths: path('M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13'),
  },
  calendar: {
    label: 'Calendar',
    paths: path('M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18'),
  },
  clock: {
    label: 'Clock',
    paths: path('M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 6v6l4 2'),
  },
  phone: {
    label: 'Phone',
    paths: path('M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z'),
  },
  mail: {
    label: 'Mail',
    paths: path('M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6'),
  },
  'map-pin': {
    label: 'Map Pin',
    paths: path('M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 10a3 3 0 100-6 3 3 0 000 6z'),
  },
  user: {
    label: 'User',
    paths: path('M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 3a4 4 0 100 8 4 4 0 000-8z'),
  },
  users: {
    label: 'Users',
    paths: path('M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75'),
  },
  check: {
    label: 'Check',
    paths: path('M20 6L9 17l-5-5'),
  },
  info: {
    label: 'Info',
    paths: path('M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 16v-4 M12 8h.01'),
  },
  warning: {
    label: 'Warning',
    paths: path('M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z'),
  },
  plus: {
    label: 'Plus',
    paths: path('M12 5v14M5 12h14'),
  },
  minus: {
    label: 'Minus',
    paths: path('M5 12h14'),
  },
  filter: {
    label: 'Filter',
    paths: path('M22 3H2l8 9.46V19l4 2v-8.54L22 3z'),
  },
  'sort-asc': {
    label: 'Sort Ascending',
    paths: path('M3 4h13M3 8h9M17 16h-5M7 20h5M12 4v16'),
  },

  // ===============================
  // Room Amenities
  // ===============================
  'bed-king': {
    label: 'King Bed',
    paths: path('M2 12h20M2 17h20M3 17v-3a2 2 0 012-2h14a2 2 0 012 2v3M2 22h20M6 12V7a2 2 0 012-2h8a2 2 0 012 2v5'),
  },
  'bed-twin': {
    label: 'Twin Beds',
    paths: path('M2 12h20M2 17h20M3 17v-3a2 2 0 012-2h14a2 2 0 012 2v3M2 22h20M5 7V5a2 2 0 012-2h10a2 2 0 012 2v2M7 12v5M17 12v5'),
  },
  bath: {
    label: 'Bath',
    paths: path('M4 12h16a2 2 0 012 2v2a4 4 0 01-4 4H6a4 4 0 01-4-4v-2a2 2 0 012-2zM6 12V5a2 2 0 012-2h3v2.25M6 6h.01M18 9v3a4 4 0 01-4 4H9a4 4 0 01-4-4V9'),
  },
  shower: {
    label: 'Shower',
    paths: path('M4 12h16M7 12v6M12 12v6M17 12v6M6 4v4M12 4v4M18 4v4M9 20h6'),
  },
  wifi: {
    label: 'WiFi',
    paths: path('M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01'),
  },
  tv: {
    label: 'TV',
    paths: path('M2 4l4 16 4-12 4 12 4-16M17 8h3M17 12h3'),
  },
  minibar: {
    label: 'Minibar',
    paths: path('M2 6h20v13H2zM4 6h4v7H4zM12 6h4v7h-4zM20 6h4v7h-4z'),
  },
  safe: {
    label: 'Safe',
    paths: path('M12 22V8M5 8h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V10a2 2 0 012-2zM8 8V6a4 4 0 118 0v2'),
  },
  'air-conditioning': {
    label: 'Air Conditioning',
    paths: path('M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07'),
  },
  balcony: {
    label: 'Balcony',
    paths: path('M3 21h18M3 10h18M5 6h14v4H5zM6 14v3M9 14v3M12 14v3M15 14v3M18 14v3M7 10V6l5-3 5 3v4'),
  },
  'ocean-view': {
    label: 'Ocean View',
    paths: path('M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0'),
  },
  'city-view': {
    label: 'City View',
    paths: path('M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 9h.01M13 9h.01M17 9h.01M9 13h.01M13 13h.01M17 13h.01'),
  },
  'garden-view': {
    label: 'Garden View',
    paths: path('M12 22V8M12 8c-4 0-6-2-6-5 0-2 2-4 6-4s6 2 6 4c0 3-2 5-6 5zM7 16c1-1 2-2 5-2s4 1 5 2M12 22c4 0 6-2 6-5 0-2-2-4-6-4s-6 2-6 4c0 3 2 5 6 5z'),
  },
  'coffee-machine': {
    label: 'Coffee Machine',
    paths: path('M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3M3 14h18'),
  },
  iron: {
    label: 'Iron',
    paths: path('M17 3H7a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2zM7 3V1M17 3V1M3 11h14a2 2 0 012 2v3a2 2 0 01-2 2H3a2 2 0 01-2-2v-3a2 2 0 012-2z'),
  },
  hairdryer: {
    label: 'Hairdryer',
    paths: path('M10 2v4M14 2v4M6 6h12l-2 8a2 2 0 01-2 2H10a2 2 0 01-2-2L6 6zM14 12a2 2 0 100 4 2 2 0 000-4z'),
  },
  slippers: {
    label: 'Slippers',
    paths: path('M4 12c0-2 2-4 6-4M6 8c0-2 2-3 4-3h4c2 0 4 1 4 3M2 14c0 2 2 4 6 4M22 14c0 2-2 4-6 4'),
  },
  bathrobe: {
    label: 'Bathrobe',
    paths: path('M12 2l-3 4h6l-3-4zM8 6v10a2 2 0 002 2h4a2 2 0 002-2V6M6 10h12'),
  },
  'room-service': {
    label: 'Room Service',
    paths: path('M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'),
  },
  breakfast: {
    label: 'Breakfast',
    paths: path('M25 9V7a2 2 0 00-2-2H1v6h22a2 2 0 002-2zM10 9v6M14 9v6M18 17v2a2 2 0 01-2 2H8a2 2 0 01-2-2v-2'),
  },

  // ===============================
  // Hotel Facilities
  // ===============================
  pool: {
    label: 'Pool',
    paths: path('M2 12h20M2 17c1-1 3-2 6-2s5 1 6 2M2 7c1-1 3-2 6-2s5 1 6 2M2 22c1-1 3-2 6-2s5 1 6 2'),
  },
  spa: {
    label: 'Spa',
    paths: path('M12 21c-4-4-8-7-8-12a8 8 0 1116 0c0 5-4 8-8 12z M12 15a3 3 0 100-6 3 3 0 000 6z'),
  },
  gym: {
    label: 'Gym',
    paths: path('M6.5 6.5h11M6.5 17.5h11M3 12h3M18 12h3M6 9v6M18 9v6M9 6v2M15 6v2M9 16v2M15 16v2'),
  },
  restaurant: {
    label: 'Restaurant',
    paths: path('M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3'),
  },
  bar: {
    label: 'Bar',
    paths: path('M8 22h8M12 11v11M17 8H7a2 2 0 01-2-2V3h14v3a2 2 0 01-2 2z'),
  },
  lounge: {
    label: 'Lounge',
    paths: path('M4 18V8l8-3 8 3v10a2 2 0 01-2 2H6a2 2 0 01-2-2zM4 18h16M8 18V13M16 18V13'),
  },
  parking: {
    label: 'Parking',
    paths: path('M9 6V4H5v14h14V6h-4V4h-1M9 6a2 2 0 104 0M15 6a2 2 0 104 0M9 18v-6h6v6'),
  },
  valet: {
    label: 'Valet Parking',
    paths: path('M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 12v4c0 .6.4 1 1 1h2M7 8h2v2H7zM16 8h2v2h-2z'),
  },
  concierge: {
    label: 'Concierge',
    paths: path('M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9 10h.01M15 10h.01M8 14s1.5 2 4 2 4-2 4-2'),
  },
  laundry: {
    label: 'Laundry',
    paths: path('M9 3h6v5l4 9-2 2H7l-2-2 4-9V3zM9 3H7l2 6h4l2-6z'),
  },
  'business-center': {
    label: 'Business Center',
    paths: path('M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2'),
  },
  'meeting-room': {
    label: 'Meeting Room',
    paths: path('M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75'),
  },
  'kids-club': {
    label: 'Kids Club',
    paths: path('M12 2a5 5 0 00-5 5c0 5 5 9 5 13 0-4 5-8 5-13a5 5 0 00-5-5zM8 21v1M16 21v1M12 18v3'),
  },
  'pet-friendly': {
    label: 'Pet Friendly',
    paths: path('M12 5c.67 0 1.35.09 2 .26 1.05-.93 2.52-.93 3.57 0 .65-.17 1.33-.26 2-.26s1.35.09 2 .26c1.05-.93 2.52-.93 3.57 0 .65-.17 1.33-.26 2-.26s1.35.09 2 .26c.45.17.87.4 1.24.71l-.7.7a4 4 0 01-5.66 0l-.71-.71c.37-.31.79-.54 1.24-.71.65-.17 1.33-.26 2-.26s1.35.09 2 .26c1.05-.93 2.52-.93 3.57 0 .65-.17 1.33-.26 2-.26s1.35.09 2 .26c.45.17.87.4 1.24.71l-.7.7a4 4 0 01-5.66 0l-.71-.71c.37-.31.79-.54 1.24-.71.65-.17 1.33-.26 2-.26s1.35.09 2 .26c1.05-.93 2.52-.93 3.57 0 .65-.17 1.33-.26 2-.26s1.35.09 2 .26c.45.17.87.4 1.24.71l-.7.7a4 4 0 01-5.66 0l-.71-.71c.37-.31.79-.54 1.24-.71z'),
  },
  accessibility: {
    label: 'Accessibility',
    paths: path('M12 2a2 2 0 00-2 2c0 2 3 3 3 5 0-2 3-3 3-5a2 2 0 00-2-2zM8 21v-4M16 21v-4M12 17v-6M6 10h12v3H6z'),
  },

  // ===============================
  // Dining
  // ===============================
  utensils: {
    label: 'Utensils',
    paths: path('M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2M7 2v20M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7'),
  },
  'wine-glass': {
    label: 'Wine Glass',
    paths: path('M8 22h8M12 11v11M17 5c-1.5 2-3.5 3-5 3s-3.5-1-5-3M17 5c0-2.5.5-4 1-5M7 5c1.5 2 3.5 3 5 3s3.5-1 5-3M7 5c0 2.5-.5 4-1 5'),
  },
  cocktail: {
    label: 'Cocktail',
    paths: path('M8 22h8M17 8h.01M15 8l1.5 4h-2l-1-4M6 8l2 10h8l2-10M9.5 4h5'),
  },
  'chef-hat': {
    label: 'Chef Hat',
    paths: path('M6 8V6a2 2 0 012-2h8a2 2 0 012 2v2M6 8a4 4 0 108 0M6 8v3h12V8'),
  },
  'menu-book': {
    label: 'Menu Book',
    paths: path('M4 19.5A2.5 2.5 0 016.5 17H20M4 4v16h16M6 8h12M6 12h12M6 16h12'),
  },
  reservation: {
    label: 'Reservation',
    paths: path('M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18'),
  },
  'dress-code': {
    label: 'Dress Code',
    paths: path('M6 2h12v4H6zM6 6h12v4H6zM6 10h12v9a2 2 0 01-2 2H8a2 2 0 01-2-2v-9z'),
  },
  'cuisine-type': {
    label: 'Cuisine Type',
    paths: path('M12 2C8 2 6 4 6 6c0 3 6 8 6 8s6-5 6-8c0-2-2-4-6-4zM6 6c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2-1-2-2z'),
  },

  // ===============================
  // Spa & Wellness
  // ===============================
  massage: {
    label: 'Massage',
    paths: path('M12 21c-4-4-8-7-8-12a8 8 0 1116 0c0 5-4 8-8 12z M12 15a3 3 0 100-6 3 3 0 000 6z'),
  },
  facial: {
    label: 'Facial',
    paths: path('M12 2a5 5 0 00-5 5c0 5 5 9 5 13 0-4 5-8 5-13a5 5 0 00-5-5zM9 6a3 3 0 116 0M9 6h.01M15 6h.01M9 10a3 3 0 116 0M9 10h.01'),
  },
  sauna: {
    label: 'Sauna',
    paths: path('M4 4h16v6H4zM6 10v10M10 10v10M14 10v10M18 10v10M8 4v2M16 4v2'),
  },
  steam: {
    label: 'Steam',
    paths: path('M12 3v4M8 5v4M16 5v4M10 9v4M14 9v4'),
  },
  yoga: {
    label: 'Yoga',
    paths: path('M12 2c-2 2-4 2-4 4 0 3 4 6 4 6s4-3 4-6c0-2-2-2-4-4zM12 22v-8M8 18l4-6 4 6M6 6h12'),
  },
  meditation: {
    label: 'Meditation',
    paths: path('M12 2c-4 0-6 3-6 6 0 4 6 8 6 12 0-4 6-8 6-12 0-3-2-6-6-6zM12 22v-6M8 20l4-4 4 4'),
  },
  'hot-stone': {
    label: 'Hot Stone',
    paths: path('M12 2a4 4 0 00-4 4c0 3 4 6 4 10 0-4 4-7 4-10a4 4 0 00-4-4zM7 19h10M8 22h8'),
  },
  aromatherapy: {
    label: 'Aromatherapy',
    paths: path('M12 3v17M9 6l3-3 3 3M9 10l3-3 3 3M9 14l3-3 3 3M6 22h12'),
  },
  manicure: {
    label: 'Manicure',
    paths: path('M4 8c0-1 1-2 2-2h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8zM7 8V6a2 2 0 012-2h2a2 2 0 012 2v2M12 12v4M10 14h4'),
  },
  fitness: {
    label: 'Fitness',
    paths: path('M6.5 6.5h11M6.5 17.5h11M3 12h3M18 12h3M6 9v6M18 9v6M9 6v2M15 6v2M9 16v2M15 16v2'),
  },

  // ===============================
  // Social Media
  // ===============================
  instagram: {
    label: 'Instagram',
    paths: path('M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153.509.5.902 1.105 1.153 1.772.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122s-.01 3.056-.06 4.122c-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772c-.5.508-1.105.902-1.772 1.153-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06s-3.056-.01-4.122-.06c-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12s.01-3.056.06-4.122c.05-1.066.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 1.802c-2.67 0-2.986.01-4.04.058-.976.045-1.505.207-1.858.344-.466.182-.8.398-1.15.748-.35.35-.566.684-.748 1.15-.137.353-.3.882-.344 1.857-.048 1.055-.058 1.37-.058 4.041 0 2.67.01 2.986.058 4.04.045.976.207 1.505.344 1.858.182.466.399.8.748 1.15.35.35.684.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058 2.67 0 2.987-.01 4.04-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.684.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041 0-2.67-.01-2.986-.058-4.04-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.055-.048-1.37-.058-4.041-.058zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 5.136a3.001 3.001 0 100-6.002 3.001 3.001 0 000 6.002zm6.424-8.67a1.07 1.07 0 11-2.14 0 1.07 1.07 0 012.14 0z'),
  },
  facebook: {
    label: 'Facebook',
    paths: path('M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z'),
  },
  twitter: {
    label: 'Twitter',
    paths: path('M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z'),
  },
  tripadvisor: {
    label: 'TripAdvisor',
    paths: path('M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'),
  },
  linkedin: {
    label: 'LinkedIn',
    paths: path('M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 100 4 2 2 0 000-4z'),
  },
  youtube: {
    label: 'YouTube',
    paths: path('M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33zM9.75 15.02l5.75-3.27-5.75-3.27v6.54z'),
  },

  // ===============================
  // Decorative
  // ===============================
  'ornament-line': {
    label: 'Ornament Line',
    paths: path('M3 12h18M3 12l2-2M3 12l-2 2M21 12l2-2M21 12l-2 2M9 10l-2 2M9 14l-2-2M15 10l2 2M15 14l2-2'),
  },
  'ornament-corner': {
    label: 'Ornament Corner',
    paths: path('M3 3h4v4M3 21h4v-4M21 3h-4v4M21 21h-4v-4'),
  },
  'divider-simple': {
    label: 'Simple Divider',
    paths: path('M3 12h18'),
  },
  'divider-ornate': {
    label: 'Ornate Divider',
    paths: path('M3 12h8M3 12l2-2M3 12l2 2M13 12h8M13 12l2-2M13 12l2 2'),
  },
  'quote-mark': {
    label: 'Quote Mark',
    paths: path('M6 17h3l2-4V7H5v6h3M16 17h3l2-4V7h-6v6h3'),
  },
  'logo-mark': {
    label: 'Logo Mark',
    paths: path('M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'),
  },
  'pattern-dot': {
    label: 'Pattern Dot',
    paths: path('M12 12m-1 0a1 1 0 110 2 1 1 0 010-2zm6 0a1 1 0 110 2 1 1 0 010-2zm-6 6a1 1 0 110 2 1 1 0 010-2zm6 0a1 1 0 110 2 1 1 0 010-2z'),
  },
  flourish: {
    label: 'Flourish',
    paths: path('M12 3c4 0 6 3 6 6 0 4-6 8-6 8s-6-4-6-8c0-3 2-6 6-6zM12 3c-4 0-6 3-6 6 0 4 6 8 6 8s6-4 6-8c0-3-2-6-6-6z'),
  },

  // ===============================
  // Booking Process
  // ===============================
  'calendar-check': {
    label: 'Calendar Check',
    paths: path('M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18M10 14l2 2 4-4'),
  },
  'room-select': {
    label: 'Room Select',
    paths: path('M3 21h18M3 7v14M21 7v14M3 7l3-4h12l3 4M6 10v7M10 10v7M14 10v7M18 10v7'),
  },
  'services-add': {
    label: 'Add Services',
    paths: path('M12 22V2M5 12h14M12 5l7 7-7 7'),
  },
  'guest-info': {
    label: 'Guest Info',
    paths: path('M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z'),
  },
  payment: {
    label: 'Payment',
    paths: path('M2 10h20M3 14h18c1 0 2-1 2-2V7l-5-3H3l-3 3v7c0 1 1 2 2 2z'),
  },

  // ===============================
  // Miscellaneous
  // ===============================
  download: {
    label: 'Download',
    paths: path('M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3'),
  },
  print: {
    label: 'Print',
    paths: path('M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z'),
  },
  'add-to-calendar': {
    label: 'Add to Calendar',
    paths: path('M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM12 11v6M9 14h6M8 2v4M16 2v4'),
  },
  language: {
    label: 'Language',
    paths: path('M12 2c-6 0-8 3-8 6 0 2 1 4 3 5 0 2 2 4 5 5 3-1 5-3 5-5 2-1 3-3 3-5 0-3-2-6-8-6zM5 8c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2-1-2-2zm14 0c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2-1-2-2zM4 13c0 1 1 2 2 2s2-1 2-2-1-2-2-2-2 1-2 2zm16 0c0 1 1 2 2 2s2-1 2-2-1-2-2-2-2 1-2 2z'),
  },
  currency: {
    label: 'Currency',
    paths: path('M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6'),
  },
  leaf: {
    label: 'Leaf',
    paths: path('M11 20A7 7 0 013.51 5.07 6.51 6.51 0 002.79 3 7.79 7.79 0 001 8a7 7 0 1011 6.92zM12 20a5 5 0 01-3-4.14M12 20a5 5 0 003-4.14M12 20V8'),
  },
};

// Export all icon names for convenience
export const iconNames = Object.keys(iconPaths);
