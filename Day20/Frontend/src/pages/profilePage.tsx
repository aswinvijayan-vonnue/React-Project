import styles from "./profilePage.module.css";
import Profile from "../components/common/profile";
import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/sessionHook";
import GetUserInfo from "../hooks/userProfileInfoHook";

const ProfilePage = () => {
  const currentPath = useLocation();
  const navigate = useNavigate();
  const { handleRemoveToken } = useAuth();
  const handleLogout = () => {
    const confirm = window.confirm("Are you sure want to logout?");
    if (!confirm) return;
    console.log(confirm);
    handleRemoveToken();
    navigate("/login");
  };
  const { user, isLoading, error } = GetUserInfo();
  if (isLoading) return <div>Loading....</div>;
  if (error) return <div>Error:{error}</div>;
  if (!user) return <div>User not found</div>;
  return (
    <div className={styles.profilPageDiv}>
      <h2 className={styles.profileHeader}>Profile</h2>
      <div className={styles.profileSectionDiv}>
        <div className={styles.profileIconContainer}>
          <Profile path={currentPath.pathname} />
          <div className={styles.nameContainer}>{user.name}</div>
        </div>
        <div className={styles.userInfoContainer}>
          <div className={styles.userInfoGroup}>
            <div className={styles.label}>Email</div>
            <div className={styles.value}>{user.email}</div>
          </div>
          <div className={styles.userInfoGroup}>
            <div className={styles.label}>Role</div>
            <div className={styles.value}>{user.role}</div>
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
