import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Please enter your name';
        if (value.length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Please enter your email address';
        if (!validateEmail(value)) return 'Please enter a valid email address (e.g., name@example.com)';
        return '';
      case 'message':
        if (!value.trim()) return 'Please enter your message';
        if (value.length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message)
    };
    
    setErrors(newErrors);
    setTouched({ name: true, email: true, message: true });
    
    // Check if form is valid
    if (!newErrors.name && !newErrors.email && !newErrors.message) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className={styles.contact}>
      <section className={styles.hero}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Contact Us
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          We'd love to hear from you
        </motion.p>
      </section>
      
      <section className={styles.content}>
        <motion.div 
          className={styles.info}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.item}>
            <Icon name="phone" size={24} />
            <div>
              <h3>Phone</h3>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className={styles.item}>
            <Icon name="mail" size={24} />
            <div>
              <h3>Email</h3>
              <p>reservations@aurumpalace.com</p>
            </div>
          </div>
          <div className={styles.item}>
            <Icon name="map-pin" size={24} />
            <div>
              <h3>Address</h3>
              <p>123 Luxury Avenue, Paradise City</p>
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div 
              key="success"
              className={styles.success}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <div className={styles.successIcon}>
                <Icon name="check" size={48} />
              </div>
              <h2>Message Sent!</h2>
              <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
              <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                Send Another Message
              </Button>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              className={styles.form}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Input
                name="name"
                label="Your Name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name ? errors.name : ''}
                icon={<Icon name="user" size={20} />}
              />
              
              <Input
                name="email"
                type="email"
                label="Your Email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email ? errors.email : ''}
                success={touched.email && !errors.email && formData.email}
                icon={<Icon name="mail" size={20} />}
              />
              
              <div className={styles.textareaWrapper}>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  className={`${styles.textarea} ${touched.message && errors.message ? styles.textareaError : ''}`}
                />
                <label className={styles.textareaLabel}>Your Message</label>
                {touched.message && errors.message && (
                  <span className={styles.textareaErrorMessage}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {errors.message}
                  </span>
                )}
              </div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button variant="primary" type="submit">
                  Send Message
                </Button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default Contact;
