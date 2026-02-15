import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import styles from './Rooms.module.css';

const Rooms = () => {
  const rooms = [
    { id: 1, name: 'Deluxe Ocean View', category: 'Deluxe', price: 450, size: 45, bed: 'King', view: 'Ocean' },
    { id: 2, name: 'Premier Garden Suite', category: 'Suite', price: 650, size: 65, bed: 'King', view: 'Garden' },
    { id: 3, name: 'Executive Suite', category: 'Suite', price: 750, size: 75, bed: 'King', view: 'Ocean' },
    { id: 4, name: 'Presidential Suite', category: 'Presidential', price: 1500, size: 150, bed: 'King', view: 'Ocean' },
    { id: 5, name: 'Royal Penthouse', category: 'Penthouse', price: 2500, size: 200, bed: 'King', view: 'Panoramic' },
    { id: 6, name: 'Family Deluxe', category: 'Deluxe', price: 550, size: 55, bed: 'Twin', view: 'Garden' },
  ];

  return (
    <div className={styles.rooms}>
      <section className={styles.hero}>
        <h1>Rooms & Suites</h1>
        <p>Discover your perfect retreat</p>
      </section>
      <section className={styles.content}>
        <div className={styles.grid}>
          {rooms.map((room) => (
            <motion.div key={room.id} className={styles.card} whileHover={{ y: -8 }}>
              <div className={styles.image}>
                <div className={styles.imagePlaceholder} />
                <span className={styles.badge}>{room.category}</span>
              </div>
              <div className={styles.info}>
                <h3>{room.name}</h3>
                <div className={styles.features}>
                  <span><Icon name="bed-king" size={16} /> {room.bed}</span>
                  <span><Icon name="ocean-view" size={16} /> {room.view}</span>
                  <span>{room.size}m²</span>
                </div>
                <div className={styles.footer}>
                  <span className={styles.price}>From ${room.price}<small>/night</small></span>
                  <Link to={`/rooms/deluxe-ocean-view`}><Button variant="ghost" size="small">Details</Button></Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Rooms;
