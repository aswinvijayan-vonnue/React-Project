import style from "./projectCard.module.css";
import Avatar from "../common/avatar";

export default function projectCard({
  projectTitle,
  owner,
  status,
}: {
  projectTitle: string;
  owner: string;
  status: string;
}) {
  return (
    <div className={style.projectCard}>
      <Avatar />
      <div className={style.projectTitle}>{projectTitle}</div>
      <div className={style.projectDetailsDiv}>
        <span>{owner}</span>
        <span>{status}</span>
      </div>
    </div>
  );
}
