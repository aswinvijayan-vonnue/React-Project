import styles from "./issueDetail.module.css";
import { useParams } from "react-router-dom";
import { PriorityBadge } from "../components/common/priorityBadge";
import { StatusBadge } from "../components/common/priorityBadge";
import OverDueIndicator from "../components/common/overDueIndicator";
import User from "../components/common/badge";
import Calendar from "../components/common/calendar";

const IssueDetails = () => {
  const { issueId } = useParams();
  console.log(issueId);
  return (
    <div className={styles.issueDetailPage}>
      <div className={styles.card}>
        <div className={styles.badgeContainer}>
          <PriorityBadge priority={"HIGH"} />
          <div>
            <button className={styles.editButton}>Update Status</button>
            <button className={styles.deletButton}>Delete</button>
            <p>{"React"}</p>
          </div>
        </div>
        <div className={styles.headerContainer}>
          <h3 className={styles.issueHeader}>{"Title"}</h3>
        </div>
        <div className={styles.descriptionContainer}>
          <p>{"abcdfhjhjh"}</p>
        </div>
        <div className={styles.cardBodyContainer}>
          <div className={styles.assigneeDiv}>
            <User />
            <p className={styles.creator}>{"Assignee"}</p>
          </div>
          <div className={styles.calendarDiv}>
            <Calendar />
            <p className={styles.datePara}>{"2026-12-12"}</p>
            <OverDueIndicator dueDate={"2026-12-12"} status={"CLOSED"} />
          </div>
        </div>
        <div className={styles.statusContainer}>
          <StatusBadge status={"CLOSED"} />
        </div>
      </div>
    </div>
  );
};

export default IssueDetails;
