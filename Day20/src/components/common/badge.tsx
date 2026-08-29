import style from "./common.module.css";
import issueBadge from "../../Assets/problem.png";

export default function badgeRender() {
  return (
    <div className={style.badgeDiv}>
      <img src={issueBadge} alt="Issue Icon" className={style.badgeImg} />
    </div>
  );
}
