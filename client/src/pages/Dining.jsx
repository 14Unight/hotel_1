import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import styles from './Dining.module.css';

const Dining = () => {
  const restaurants = [
    { name: 'La Maison Dorée', cuisine: 'French', hours: '7:00 PM - 11:00 PM', description: 'Michelin-starred fine dining' },
    { name: 'Sakura', cuisine: 'Japanese', hours: '6:00 PM - 10:30 PM', description: 'Contemporary omakase experience' },
    { name: 'The Golden Grill', cuisine: 'Mediterranean', hours: '12:00 PM - 10:00 PM', description: 'Ocean-to-table seafood' },
  ];

  return (
    <div className={styles.dining}>
      <section className={styles.hero}>
        <h1>Dining</h1>
        <p>Exquisite culinary experiences</p>
      </section>
      <section className={styles.content}>
        {restaurants.map((r, i) => (
          <div key={i} className={styles.restaurant}>
            <div className={styles.image}><div className={styles.imagePlaceholder} /></div>
            <div className={styles.info}>
              <span className={styles.cuisine}>{r.cuisine}</span>
              <h2>{r.name}</h2>
              <p>{r.description}</p>
              <p className={styles.hours}><Icon name="clock" size={16} /> {r.hours}</p>
              <Button variant="outline">Reserve a Table</Button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Dining;
