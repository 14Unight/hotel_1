import { Link } from 'react-router-dom';
import { Icon } from '../components/icons';
import Button from '../components/common/Button';
import styles from './NotFound.module.css';

const NotFound = () => (
  <div className={styles.notFound}>
    <div className={styles.content}>
      <Icon name="logo-mark" size={80} />
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/"><Button variant="primary">Return Home</Button></Link>
    </div>
  </div>
);
export default NotFound;
