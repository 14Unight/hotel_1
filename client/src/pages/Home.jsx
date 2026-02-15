import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import styles from './Home.module.css';

/**
 * Home Page - Main landing page for Aurum Palace
 * Features hero, welcome, rooms preview, dining, spa, testimonials, gallery, and newsletter
 */

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

/**
 * Hero Section - Full screen with video/image background
 */
const HeroSection = () => {
  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.heroBackground}>
        <div className={styles.heroOverlay} />
        {/* Placeholder for video - in production use actual video */}
        <div className={styles.heroImage} />
      </div>

      {/* Content */}
      <div className={styles.heroContent}>
        <motion.div
          className={styles.heroText}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.span className={styles.heroSubtitle} variants={fadeInUp}>
            Welcome to
          </motion.span>
          <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
            Experience Timeless Luxury
          </motion.h1>
          <motion.p className={styles.heroDescription} variants={fadeInUp}>
            Where every moment becomes a cherished memory
          </motion.p>
          <motion.div className={styles.heroActions} variants={fadeInUp}>
            <Button variant="primary" size="large">
              Book Your Stay
            </Button>
            <Button variant="outline" size="large">
              Explore Rooms
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>Scroll</span>
        <Icon name="arrow-down" size={20} />
      </motion.div>
    </section>
  );
};

/**
 * Welcome Section - Introduction to the hotel
 */
const WelcomeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className={styles.welcome} ref={ref}>
      <div className={styles.container}>
        <div className={styles.welcomeGrid}>
          <motion.div
            className={styles.welcomeContent}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <span className={styles.sectionLabel}>Welcome to Aurum Palace</span>
            <h2 className={styles.sectionTitle}>
              A Legacy of Excellence Since 1923
            </h2>
            <p className={styles.welcomeText}>
              Nestled along pristine shores, Aurum Palace has been the epitome of luxury 
              hospitality for over a century. Our commitment to excellence is reflected in 
              every detail, from the meticulously curated art collections to the personalized 
              service that anticipates your every need.
            </p>
            <p className={styles.welcomeText}>
              Every room tells a story of timeless elegance, every dish is a masterpiece 
              of culinary artistry, and every moment spent here becomes a treasured memory.
            </p>
            <Button variant="outline">
              Discover Our Story
            </Button>
          </motion.div>

          <motion.div
            className={styles.welcomeImages}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <div className={styles.welcomeImage1}>
              <div className={styles.imagePlaceholder} />
            </div>
            <div className={styles.welcomeImage2}>
              <div className={styles.imagePlaceholder} />
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div 
          className={styles.stats}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <div className={styles.stat}>
            <span className={styles.statNumber}>1923</span>
            <span className={styles.statLabel}>Year Established</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>147</span>
            <span className={styles.statLabel}>Luxury Rooms</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>5</span>
            <span className={styles.statLabel}>Fine Restaurants</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>15</span>
            <span className={styles.statLabel}>World Awards</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Rooms Preview Section
 */
const RoomsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const rooms = [
    {
      name: 'Deluxe Ocean View',
      category: 'Deluxe',
      price: 450,
      image: 'deluxe',
    },
    {
      name: 'Executive Suite',
      category: 'Suite',
      price: 750,
      image: 'suite',
    },
    {
      name: 'Presidential Suite',
      category: 'Presidential',
      price: 1500,
      image: 'presidential',
    },
  ];

  return (
    <section className={styles.rooms} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.sectionHeader}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <span className={styles.sectionLabel}>Accommodations</span>
          <h2 className={styles.sectionTitle}>Refined Residences</h2>
          <p className={styles.sectionDescription}>
            Each room and suite is designed as a private sanctuary, blending 
            contemporary luxury with timeless elegance.
          </p>
        </motion.div>

        <motion.div
          className={styles.roomsGrid}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {rooms.map((room, index) => (
            <motion.div
              key={room.name}
              className={styles.roomCard}
              variants={fadeInUp}
            >
              <div className={styles.roomImage}>
                <div className={styles.imagePlaceholder} />
                <span className={styles.roomBadge}>{room.category}</span>
              </div>
              <div className={styles.roomContent}>
                <h3 className={styles.roomName}>{room.name}</h3>
                <div className={styles.roomFeatures}>
                  <span><Icon name="bed-king" size={16} /> King Bed</span>
                  <span><Icon name="ocean-view" size={16} /> Ocean View</span>
                  <span><Icon name="wifi" size={16} /> WiFi</span>
                </div>
                <div className={styles.roomFooter}>
                  <span className={styles.roomPrice}>
                    From ${room.price} <small>/ night</small>
                  </span>
                  <Button variant="ghost" size="small">
                    View Details
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className={styles.roomsCta}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <Link to="/rooms">
            <Button variant="primary">View All Rooms</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Dining Section
 */
const DiningSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const restaurants = [
    {
      name: 'La Maison Dorée',
      cuisine: 'French Fine Dining',
      description: 'Michelin-starred experience',
    },
    {
      name: 'Sakura',
      cuisine: 'Japanese Contemporary',
      description: 'Authentic omakase journey',
    },
    {
      name: 'The Golden Grill',
      cuisine: 'Mediterranean',
      description: 'Ocean-to-table seafood',
    },
  ];

  return (
    <section className={styles.dining} ref={ref}>
      <div className={styles.diningBackground}>
        <div className={styles.diningOverlay} />
      </div>
      
      <div className={styles.container}>
        <motion.div
          className={styles.sectionHeader}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <span className={styles.sectionLabel}>Culinary Excellence</span>
          <h2 className={styles.sectionTitle}>Extraordinary Dining</h2>
          <p className={styles.sectionDescription}>
            Embark on a gastronomic journey with our award-winning restaurants, 
            each offering a unique celebration of flavor.
          </p>
        </motion.div>

        <motion.div
          className={styles.diningGrid}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.name}
              className={styles.diningCard}
              variants={fadeInUp}
            >
              <div className={styles.diningImage}>
                <div className={styles.imagePlaceholder} />
              </div>
              <div className={styles.diningContent}>
                <span className={styles.diningCuisine}>{restaurant.cuisine}</span>
                <h3 className={styles.diningName}>{restaurant.name}</h3>
                <p className={styles.diningDescription}>{restaurant.description}</p>
                <Button variant="ghost" size="small">
                  Learn More
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Spa Section
 */
const SpaSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className={styles.spa} ref={ref}>
      <div className={styles.container}>
        <div className={styles.spaGrid}>
          <motion.div
            className={styles.spaContent}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <span className={styles.sectionLabel}>Wellness</span>
            <h2 className={styles.sectionTitle}>Serenity Awaits</h2>
            <p className={styles.spaText}>
              Discover a realm of tranquility at our world-class spa. From ancient 
              healing traditions to modern wellness therapies, every treatment is 
              designed to restore balance and harmony.
            </p>
            <ul className={styles.spaFeatures}>
              <li><Icon name="spa" size={20} /> Holistic Spa Treatments</li>
              <li><Icon name="yoga" size={20} /> Private Yoga Sessions</li>
              <li><Icon name="sauna" size={20} /> Thermal Suites</li>
              <li><Icon name="pool" size={20} /> Infinity Pool</li>
            </ul>
            <Button variant="primary">
              Discover Spa
            </Button>
          </motion.div>

          <motion.div
            className={styles.spaImage}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeInUp}
          >
            <div className={styles.imagePlaceholder} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/**
 * Testimonials Section
 */
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const testimonials = [
    {
      name: 'Alexandra Chen',
      country: 'Singapore',
      rating: 5,
      text: 'An extraordinary experience from start to finish. The attention to detail is impeccable.',
    },
    {
      name: 'James Wellington',
      country: 'United Kingdom',
      rating: 5,
      text: 'Aurum Palace sets the standard for luxury hospitality. Truly unforgettable.',
    },
    {
      name: 'Marie Dubois',
      country: 'France',
      rating: 5,
      text: 'The perfect blend of classic elegance and modern comfort. Already planning my return.',
    },
  ];

  return (
    <section className={styles.testimonials} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.sectionHeader}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <span className={styles.sectionLabel}>Guest Reviews</span>
          <h2 className={styles.sectionTitle}>What Our Guests Say</h2>
        </motion.div>

        <motion.div
          className={styles.testimonialsGrid}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className={styles.testimonialCard}
              variants={fadeInUp}
            >
              <div className={styles.testimonialStars}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Icon key={i} name="star-filled" size={16} />
                ))}
              </div>
              <p className={styles.testimonialText}>"{testimonial.text}"</p>
              <div className={styles.testimonialAuthor}>
                <span className={styles.authorName}>{testimonial.name}</span>
                <span className={styles.authorCountry}>{testimonial.country}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Newsletter Section
 */
const NewsletterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className={styles.newsletter} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.newsletterContent}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <Icon name="mail" size={32} />
          <h2 className={styles.newsletterTitle}>Stay Connected</h2>
          <p className={styles.newsletterText}>
            Subscribe to receive exclusive offers, special events, and insights 
            into the world of Aurum Palace.
          </p>
          <form className={styles.newsletterForm}>
            <input
              type="email"
              placeholder="Enter your email"
              className={styles.newsletterInput}
              required
            />
            <Button variant="primary" type="submit">
              Subscribe
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Main Home Page Component
 */
const Home = () => {
  return (
    <div className={styles.home}>
      <HeroSection />
      <WelcomeSection />
      <RoomsSection />
      <DiningSection />
      <SpaSection />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
};

export default Home;
