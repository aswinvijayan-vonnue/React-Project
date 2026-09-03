import styles from "./common.module.css";
import ProfileIcon from "../../Assets/profile.png";

const Profile = ({path}:{path:string}) => {
  return (
    <div className={path==="/profile" ? styles.profileDiv : styles.profileIconDiv}>
      <img src={ProfileIcon} alt="User" className={styles.profileImg} />
    </div>
  );
};

export default Profile;
