import styles from './IntroComponent.module.css';
import mainImg from '../../assets/mainImg.png';
import NAV from '../../assets/NAV.png';
import { Link } from "react-router-dom";

const IntroComponent = () => {
  return (
 <div className={styles.IntroContainer}>
  <img src={mainImg} alt="Homepage" />
  <img src={NAV} alt="Navigation" />

  <div className={styles.textContent}>
    <h1>Manage your tasks</h1>
    <p>You can easily manage all of your daily tasks</p>
  </div>

  <div className={styles.nextLinkContainer}>
    <Link to="/Onbording" className={styles.getStartedButton}>
      Next
    </Link>
  </div>
</div>

  );
};

export default IntroComponent;

