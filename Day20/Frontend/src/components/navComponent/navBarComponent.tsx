import { Link } from "react-router-dom";
import styles from "./navBarComponent.module.css";

function NavBar() {
  return (
    <nav className={styles.navBar}>
      <Link to="/" className={styles.navContent}>Home</Link>
      <Link to="/issues" className={styles.navContent}>Issues</Link>
    </nav>
  );
}

export default NavBar;
