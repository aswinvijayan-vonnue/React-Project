import { Link } from "react-router-dom";
import styles from "./notFoundPage.module.css";

const NotFoundPage=()=>{
    return (
        <div className={styles.notFoundContainer}>
            <h1 className={styles.notFoundHeader}>404</h1>
            <p className={styles.notFoundContent}>Page not found</p>
            <Link to="/" className={styles.backHomeLink}>Go back home</Link>
        
    </div>
    )
}

export default NotFoundPage