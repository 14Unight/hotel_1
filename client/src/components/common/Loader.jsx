import { motion } from 'framer-motion';
import styles from './Loader.module.css';

/**
 * Loader Component - Animated luxury logo loader
 * Displays during lazy loading of page components
 */
const Loader = () => {
  return (
    <div className={styles.loader}>
      <div className={styles.content}>
        {/* Logo Mark Animation */}
        <motion.svg
          viewBox="0 0 100 100"
          className={styles.logo}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Letter A */}
          <motion.path
            d="M50 15 L20 85 H35 L42 68 H58 L65 85 H80 L50 15Z M50 35 L58 55 H42 L50 35Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
          />
          {/* Letter P */}
          <motion.path
            d="M65 15 H80 C90 15 95 25 95 35 C95 45 90 50 80 50 H65 V15Z M65 30 V40 H80 C85 40 87 38 87 35 C87 32 85 30 80 30 H65Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.6 }}
          />
        </motion.svg>

        {/* Hotel Name */}
        <motion.div
          className={styles.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <span className={styles.aurum}>AURUM</span>
          <span className={styles.palace}>PALACE</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          Luxury Hotels & Resorts
        </motion.p>
      </div>

      {/* Animated line */}
      <motion.div
        className={styles.line}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1.5, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default Loader;
