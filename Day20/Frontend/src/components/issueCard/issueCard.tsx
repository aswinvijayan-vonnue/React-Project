import styles from "./issueCard.module.css";
import User from "../common/badge";
import Calendar from "../common/calendar";
import { PriorityBadge } from "../common/priorityBadge";
import { StatusBadge } from "../common/priorityBadge";
import OverDueIndicator from "../common/overDueIndicator";
import type { PriorityType } from "../layouts/mainBody/mainBody";
import type { IssueType } from "../../types/types";

interface IssueCardProp {
  title: string;
  priority: PriorityType;
  status: IssueType;
  assignee: string;
  dueDate: string;
  project: string;
  description: string;
  onEdit: (e:React.MouseEvent<HTMLButtonElement>) => void;
  onClick: () => void;
}
export function IssueCard({
  title,
  priority,
  status,
  assignee,
  dueDate,
  project,
  description,
  onEdit,
  onClick,
}: IssueCardProp) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.badgeContainer}>
        <PriorityBadge priority={priority} />
        <div>
          <button className={styles.editButton} onClick={onEdit}>
            Edit
          </button>
          <p>{project}</p>
        </div>
      </div>
      <div className={styles.headerContainer}>
        <h3 className={styles.issueHeader}>{title}</h3>
      </div>
      <div className={styles.descriptionContainer}>
        <p>{description}</p>
      </div>
      <div className={styles.cardBodyContainer}>
        <div className={styles.assigneeDiv}>
          <User />
          <p className={styles.creator}>{assignee}</p>
        </div>
        <div className={styles.calendarDiv}>
          <Calendar />
          <p className={styles.datePara}>{dueDate}</p>
          <OverDueIndicator dueDate={dueDate} status={status} />
        </div>
      </div>
      <div className={styles.statusContainer}>
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
