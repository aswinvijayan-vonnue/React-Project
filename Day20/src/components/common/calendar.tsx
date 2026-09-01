import style from "./common.module.css";
import Calendar from "../../Assets/check-mark.png";

export default function CalendarBadge() {
  return (
    <div className={style.badgeDiv}>
      <img src={Calendar} alt="calendar Icon" className={style.badgeImg} />
    </div>
  );
}
