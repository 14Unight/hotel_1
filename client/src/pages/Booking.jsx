import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import styles from './Booking.module.css';

const Booking = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateField = (name, value) => {
    switch (name) {
      case 'checkIn':
        if (!value) return 'Please select check-in date';
        return '';
      case 'checkOut':
        if (!value) return 'Please select check-out date';
        if (formData.checkIn && new Date(value) <= new Date(formData.checkIn)) {
          return 'Check-out must be after check-in';
        }
        return '';
      case 'firstName':
        if (!value.trim()) return 'Please enter your first name';
        return '';
      case 'lastName':
        if (!value.trim()) return 'Please enter your last name';
        return '';
      case 'email':
        if (!value.trim()) return 'Please enter your email';
        if (!validateEmail(value)) return 'Please enter a valid email';
        return '';
      case 'phone':
        if (!value.trim()) return 'Please enter your phone number';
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

  const handleNext = () => {
    const fieldsToValidate = step === 1 
      ? ['checkIn', 'checkOut'] 
      : ['firstName', 'lastName', 'email', 'phone'];
    
    const newErrors = {};
    fieldsToValidate.forEach(field => {
      newErrors[field] = validateField(field, formData[field]);
    });
    
    setErrors(newErrors);
    setTouched(fieldsToValidate.reduce((acc, f) => ({ ...acc, [f]: true }), {}));
    
    if (!Object.values(newErrors).some(e => e)) {
      setStep(step + 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/booking/confirmation');
  };

  const steps = [
    { id: 1, label: 'Dates', icon: 'calendar-check' },
    { id: 2, label: 'Room', icon: 'room-select' },
    { id: 3, label: 'Details', icon: 'guest-info' },
    { id: 4, label: 'Payment', icon: 'payment' }
  ];

  return (
    <div className={styles.booking}>
      <section className={styles.hero}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Book Your Stay
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Experience luxury awaits
        </motion.p>
      </section>
      
      <section className={styles.content}>
        {/* Progress Steps */}
        <div className={styles.steps}>
          {steps.map((s, index) => (
            <div 
              key={s.id} 
              className={`${styles.step} ${step >= s.id ? styles.active : ''} ${step > s.id ? styles.completed : ''}`}
              onClick={() => step > s.id && setStep(s.id)}
            >
              <div className={styles.stepIcon}>
                <Icon name={s.icon} size={20} />
              </div>
              <span className={styles.stepLabel}>{s.label}</span>
              {index < steps.length - 1 && <div className={styles.stepLine} />}
            </div>
          ))}
        </div>

        {/* Form Steps */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              className={styles.formStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Select Your Dates</h2>
              <div className={styles.formGrid}>
                <Input
                  name="checkIn"
                  type="date"
                  label="Check-in Date"
                  value={formData.checkIn}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.checkIn ? errors.checkIn : ''}
                />
                <Input
                  name="checkOut"
                  type="date"
                  label="Check-out Date"
                  value={formData.checkOut}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.checkOut ? errors.checkOut : ''}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label>Guests</label>
                <select name="guests" value={formData.guests} onChange={handleChange}>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div>
              <div className={styles.actions}>
                <Button variant="primary" onClick={handleNext}>
                  Continue to Room Selection
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              className={styles.formStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Select Your Room</h2>
              <div className={styles.roomOptions}>
                <div className={`${styles.roomOption} ${styles.selected}`}>
                  <div className={styles.roomOptionImage}>
                    <div className={styles.roomPlaceholder} />
                  </div>
                  <div className={styles.roomOptionInfo}>
                    <h3>Deluxe Ocean View</h3>
                    <p>King Bed • Ocean View • 45m²</p>
                    <span className={styles.roomPrice}>$450 <small>/ night</small></span>
                  </div>
                </div>
              </div>
              <div className={styles.actions}>
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button variant="primary" onClick={handleNext}>Continue to Details</Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              className={styles.formStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Guest Details</h2>
              <div className={styles.formGrid}>
                <Input
                  name="firstName"
                  label="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.firstName ? errors.firstName : ''}
                />
                <Input
                  name="lastName"
                  label="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.lastName ? errors.lastName : ''}
                />
                <Input
                  name="email"
                  type="email"
                  label="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email ? errors.email : ''}
                  success={touched.email && !errors.email && formData.email}
                />
                <Input
                  name="phone"
                  label="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.phone ? errors.phone : ''}
                />
              </div>
              <div className={styles.actions}>
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button variant="primary" onClick={handleNext}>Continue to Payment</Button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              className={styles.formStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Payment Details</h2>
              <div className={styles.paymentMock}>
                <p>This is a demo. No actual payment will be processed.</p>
                <div className={styles.summary}>
                  <h3>Booking Summary</h3>
                  <p>Deluxe Ocean View</p>
                  <p>2 Guests</p>
                  <p>3 Nights</p>
                  <p className={styles.total}>Total: $1,350</p>
                </div>
              </div>
              <div className={styles.actions}>
                <Button variant="ghost" onClick={() => setStep(3)}>Back</Button>
                <Button variant="primary" onClick={handleSubmit}>Confirm Booking</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default Booking;
