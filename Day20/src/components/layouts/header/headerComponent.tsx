import style from "./headerComponent.module.css";
import Profile from "../../common/profile";
import { Link,useLocation } from "react-router-dom";

export function Header() {
    const currentPath=useLocation();
  return (
    <div className={style.headerContainer}>
      <h1 className={style.mainHeading}>DashBoard</h1>

      <Link to="/profile">
        <Profile path={currentPath.pathname}/>
      </Link>
    </div>
  );
}
