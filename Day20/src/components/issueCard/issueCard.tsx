import styles from "./issueCard.module.css";
import User from "../common/badge";
import Calendar from "../common/calendar";
import { PriorityBadge } from "../common/priorityBadge";
import { StatusBadge } from "../common/priorityBadge";
import OverDueIndicator from "../common/overDueIndicator";
export function IssueCard({
  title,
  priority,
  status,
  assignee,
  dueDate,
}: {
  title: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "IN-PROGRESS" | "CLOSED";
  assignee: string;
  dueDate: string;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.badgeContainer}>
        <PriorityBadge priority={priority} />
      </div>
      <div className={styles.headerContainer}>
        <h3 className={styles.issueHeader}>{title}</h3>
      </div>
      <div className={styles.cardBodyContainer}>
        <div className={styles.assigneeDiv}>
          <User />
          <p className={styles.creator}>{assignee}</p>
        </div>
        <div className={styles.calendarDiv}>
          <Calendar />
          <p className={styles.datePara}>{dueDate}</p>
          <OverDueIndicator dueDate={dueDate} status={status}/>
        </div>
      </div>
      <div className={styles.statusContainer}>
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
