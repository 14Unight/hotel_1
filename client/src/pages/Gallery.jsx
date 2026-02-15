import styles from './Gallery.module.css';

const Gallery = () => {
  const images = Array.from({ length: 9 }, (_, i) => i + 1);
  return (
    <div className={styles.gallery}>
      <section className={styles.hero}><h1>Gallery</h1><p>Explore our beautiful property</p></section>
      <section className={styles.content}>
        <div className={styles.grid}>{images.map(n => <div key={n} className={styles.image}><div className={styles.placeholder} /></div>)}</div>
      </section>
    </div>
  );
};
export default Gallery;
