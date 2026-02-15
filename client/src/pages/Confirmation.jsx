import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import styles from './Confirmation.module.css';

const Confirmation = () => {
  return (
    <div className={styles.confirmation}>
      <section className={styles.content}>
        <motion.div className={styles.icon} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>
          <Icon name="check" size={64} />
        </motion.div>
        <h1>Booking Confirmed!</h1>
        <p className={styles.number}>Confirmation #APH-2024-12345</p>
        <p>Thank you for choosing Aurum Palace. A confirmation email has been sent to your inbox.</p>
        <div className={styles.actions}>
          <Button variant="primary">Add to Calendar</Button>
          <Link to="/"><Button variant="outline">Back to Home</Button></Link>
        </div>
      </section>
    </div>
  );
};
export default Confirmation;
