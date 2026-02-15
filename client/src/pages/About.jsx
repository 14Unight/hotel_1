import styles from './About.module.css';
const About = () => (
  <div className={styles.about}>
    <section className={styles.hero}><h1>About Us</h1><p>A legacy of luxury since 1923</p></section>
    <section className={styles.content}>
      <h2>Our Story</h2>
      <p>Founded in 1923, Aurum Palace has been the destination of choice for discerning travelers seeking the finest luxury hospitality. Our commitment to excellence continues to define the art of luxury living.</p>
    </section>
  </div>
);
export default About;
