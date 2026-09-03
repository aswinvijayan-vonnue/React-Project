import Caution from "../common/dangerBadge";
import styles from "./common.module.css";
import type { IssueType } from "../../types/types";
export default function OverDueIndicator({
  status,
  dueDate,
}: {
  status: IssueType;
  dueDate: string;
}) {
  const due = new Date(dueDate);
  if (Number.isNaN(due.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  const res = today.getTime() - due.getTime();
  if (res <= 0 || status === "COMPLETED") return null;
  else {
    return (
      <div className={styles.cautionDiv}>
        <Caution />
        <p className={styles.cautionDesc}> Missed deadline</p>
      </div>
    );
  }
}
