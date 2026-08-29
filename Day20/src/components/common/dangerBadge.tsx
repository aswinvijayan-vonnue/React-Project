import styles from "./common.module.css";
import Caution from "../../Assets/danger.png";

export default function RenderCaution() {
  return (
    <div className={styles.badgeDiv}>
      <img src={Caution} alt="alert icon" className={styles.cautionBadge} />
    </div>
  );
}
