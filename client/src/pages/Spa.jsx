import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import styles from './Spa.module.css';

const Spa = () => {
  const treatments = [
    { name: 'Signature Gold Massage', duration: 90, price: 350, description: 'Our signature treatment with 24k gold infused oil' },
    { name: 'Deep Tissue Massage', duration: 60, price: 220, description: 'Therapeutic massage for muscle relief' },
    { name: 'Royal Facial', duration: 75, price: 280, description: 'Rejuvenating facial with gold and collagen' },
  ];

  return (
    <div className={styles.spa}>
      <section className={styles.hero}>
        <h1>Spa & Wellness</h1>
        <p>Restore your body and mind</p>
      </section>
      <section className={styles.content}>
        <div className={styles.intro}>
          <h2>Holistic Wellness</h2>
          <p>Experience tranquility at our award-winning spa</p>
        </div>
        <div className={styles.grid}>
          {treatments.map((t, i) => (
            <div key={i} className={styles.card}>
              <h3>{t.name}</h3>
              <p>{t.description}</p>
              <p className={styles.details}>{t.duration} min — ${t.price}</p>
              <Button variant="outline" size="small">Book Treatment</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Spa;
