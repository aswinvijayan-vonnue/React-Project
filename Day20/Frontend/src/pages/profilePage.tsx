import styles from "./profilePage.module.css";
import Profile from "../components/common/profile";
import { useLocation, useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const currentPath = useLocation();
  const navigate = useNavigate();
  const handleLogout = () => {
    const confirm = window.confirm("Are you sure want to logout?");
    if (!confirm) return;
    console.log(confirm);
    navigate("/login");
  };
  return (
    <div className={styles.profilPageDiv}>
      <h2 className={styles.profileHeader}>Profile</h2>
      <div className={styles.profileSectionDiv}>
        <div className={styles.profileIconContainer}>
          <Profile path={currentPath.pathname} />
          <div className={styles.nameContainer}>Amal</div>
        </div>
        <div className={styles.userInfoContainer}>
          <div className={styles.userInfoGroup}>
            <div className={styles.label}>Email</div>
            <div className={styles.value}>amal@gmail.com</div>
          </div>
          <div className={styles.userInfoGroup}>
            <div className={styles.label}>Role</div>
            <div className={styles.value}>Developer</div>
          </div>
        </div>
        <div className={styles.signoutContainer}>
          <button className={styles.signoutButton} onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
