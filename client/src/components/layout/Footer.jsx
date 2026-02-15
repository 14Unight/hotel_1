import { Link } from 'react-router-dom';
import { Icon } from '../icons';
import Button from '../common/Button';
import styles from './Footer.module.css';

/**
 * Footer Component - Site footer with contact info, links, and newsletter
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/rooms', label: 'Rooms & Suites' },
    { to: '/dining', label: 'Dining' },
    { to: '/spa', label: 'Spa & Wellness' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  const socialLinks = [
    { name: 'instagram', href: 'https://instagram.com', label: 'Instagram' },
    { name: 'facebook', href: 'https://facebook.com', label: 'Facebook' },
    { name: 'twitter', href: 'https://twitter.com', label: 'Twitter' },
    { name: 'tripadvisor', href: 'https://tripadvisor.com', label: 'TripAdvisor' },
  ];

  return (
    <footer className={styles.footer}>
      {/* Main Footer */}
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Brand Column */}
            <div className={styles.brand}>
              <Link to="/" className={styles.logo}>
                <span className={styles.logoText}>
                  <span className={styles.aurum}>AURUM</span>
                  <span className={styles.palace}>PALACE</span>
                </span>
              </Link>
              <p className={styles.tagline}>
                Experience timeless luxury at Aurum Palace, where every moment becomes a cherished memory.
              </p>
              <div className={styles.social}>
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={styles.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon name={social.name} size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Quick Links</h4>
              <ul className={styles.links}>
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Contact</h4>
              <ul className={styles.contactList}>
                <li>
                  <Icon name="map-pin" size={18} />
                  <span>
                    123 Luxury Avenue<br />
                    Paradise City, PC 12345
                  </span>
                </li>
                <li>
                  <Icon name="phone" size={18} />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li>
                  <Icon name="mail" size={18} />
                  <span>reservations@aurumpalace.com</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Newsletter</h4>
              <p className={styles.newsletterText}>
                Subscribe to receive exclusive offers and updates about our hotel.
              </p>
              <form className={styles.newsletterForm}>
                <input
                  type="email"
                  placeholder="Your email address"
                  className={styles.input}
                  required
                />
                <Button variant="primary" type="submit">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className={styles.container}>
          <div className={styles.bottomContent}>
            <p className={styles.copyright}>
              © {currentYear} Aurum Palace. All rights reserved.
            </p>
            <div className={styles.legal}>
              <Link to="/privacy" className={styles.legalLink}>
                Privacy Policy
              </Link>
              <Link to="/terms" className={styles.legalLink}>
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
