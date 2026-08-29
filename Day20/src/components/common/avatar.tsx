import AvatarIcon from "../../Assets/bear.png";
import style from "./common.module.css";

export default function renderAvatar() {
  return (
    <div className={style.badgeDiv}>
      <img src={AvatarIcon} alt="avatar" className={style.avatarImg} />
    </div>
  );
}
