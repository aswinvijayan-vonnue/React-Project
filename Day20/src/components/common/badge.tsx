import style from "./common.module.css";
import User from "../../Assets/user.png";

export default function badgeRender() {
  return (
    <div className={style.badgeDiv}>
      <img src={User} alt="user Icon" className={style.badgeImg} />
    </div>
  );
}
