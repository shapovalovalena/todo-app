import styles from "./OnbordingComponent.module.css";
import Frame162 from "../../assets/Frame162.png";
import NAV2 from "../../assets/NAV2.png";
import { Link } from "react-router-dom";

const OnbordingComponent = () => {
  return (
    <div className={styles.OnbordingContainer}>
      <img src={Frame162} alt="Homepage2"  />
      <img src={NAV2} alt="Navigation2" />

      <div className={styles.textContent2}>
        <h1>Create daily routine</h1>
        <p>
          In Uptodo you can create your personalized routine to stay productive
        </p>
      </div>

      <div className={styles.buttonContainer}>
        <Link to="/" className={styles.backButton}>
          Back
        </Link>
        <Link to="/HomeScreen" className={styles.getStartedButton}>
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default OnbordingComponent;

