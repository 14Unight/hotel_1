import { useParams } from 'react-router-dom';
import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import styles from './RoomDetail.module.css';

const RoomDetail = () => {
  const { slug } = useParams();
  
  return (
    <div className={styles.roomDetail}>
      <section className={styles.hero}>
        <div className={styles.imagePlaceholder} />
        <div className={styles.heroContent}>
          <span className={styles.category}>Deluxe</span>
          <h1>Deluxe Ocean View</h1>
          <p className={styles.price}>From $450 <small>/ night</small></p>
        </div>
      </section>
      <section className={styles.content}>
        <div className={styles.main}>
          <h2>Room Overview</h2>
          <p>Experience unparalleled luxury in our Deluxe Ocean View rooms, featuring floor-to-ceiling windows with breathtaking panoramic views of the ocean.</p>
          <div className={styles.amenities}>
            <h3>Amenities</h3>
            <ul>
              <li><Icon name="wifi" size={20} /> High-Speed WiFi</li>
              <li><Icon name="tv" size={20} /> 55" Smart TV</li>
              <li><Icon name="minibar" size={20} /> Premium Minibar</li>
              <li><Icon name="safe" size={20} /> In-Room Safe</li>
              <li><Icon name="coffee-machine" size={20} /> Nespresso Machine</li>
              <li><Icon name="balcony" size={20} /> Private Balcony</li>
            </ul>
          </div>
        </div>
        <div className={styles.sidebar}>
          <div className={styles.bookingCard}>
            <h3>Book This Room</h3>
            <Button variant="primary" fullWidth>Book Now</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoomDetail;
