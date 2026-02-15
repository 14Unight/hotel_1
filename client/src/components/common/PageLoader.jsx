import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './PageLoader.module.css';

/**
 * PageLoader - Luxury splash screen with animated logo
 * Displays for 5 seconds on initial load
 */
const PageLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress from 0 to 100 over 5 seconds
    const duration = 5000;
    const interval = 50;
    const increment = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete?.(), 300);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className={styles.loader}>
      <div className={styles.content}>
        {/* Logo Animation */}
        <motion.div 
          className={styles.logoWrapper}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <svg 
            viewBox="0 0 100 100" 
            className={styles.logo}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background */}
            <rect width="100" height="100" fill="#0A0A0A" className={styles.logoBg}/>
            
            {/* Main Building - draws on load */}
            <motion.path
              d="M50 15 L20 85 H35 L42 68 H58 L65 85 H80 L50 15Z"
              fill="none"
              stroke="#C5A054"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
            />
            
            {/* Roof detail */}
            <motion.path
              d="M50 35 L58 55 H42 L50 35Z"
              fill="none"
              stroke="#C5A054"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1, ease: "easeInOut" }}
            />
            
            {/* Tower */}
            <motion.path
              d="M65 15 H80 C90 15 95 25 95 35 C95 45 90 50 80 50 H65 V15Z"
              fill="none"
              stroke="#C5A054"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 1.5, ease: "easeInOut" }}
            />
            
            {/* Tower windows */}
            <motion.path
              d="M65 30 V40 H80 C85 40 87 38 87 35 C87 32 85 30 80 30 H65Z"
              fill="none"
              stroke="#C5A054"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 2, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        {/* Hotel Name */}
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          AURUM PALACE
        </motion.h1>
        
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Luxury Redefined
        </motion.p>

        {/* Progress Bar */}
        <div className={styles.progressWrapper}>
          <motion.div 
            className={styles.progressBar}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        
        <motion.p 
          className={styles.loadingText}
          key={progress < 100 ? 'loading' : 'complete'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {progress < 100 ? 'Preparing your experience...' : 'Welcome'}
        </motion.p>
      </div>

      {/* Decorative Elements */}
      <div className={styles.cornerTL} />
      <div className={styles.cornerTR} />
      <div className={styles.cornerBL} />
      <div className={styles.cornerBR} />
      
      {/* Animated Lines */}
      <motion.div 
        className={styles.line1}
        animate={{ scaleX: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 5, times: [0, 0.1, 0.9, 1] }}
      />
      <motion.div 
        className={styles.line2}
        animate={{ scaleX: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 5, times: [0, 0.1, 0.9, 1], delay: 0.1 }}
      />
    </div>
  );
};

export default PageLoader;
