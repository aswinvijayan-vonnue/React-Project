import styles from "./issueDetail.module.css";
import { useParams } from "react-router-dom";
import { PriorityBadge } from "../components/common/priorityBadge";
import { StatusBadge } from "../components/common/priorityBadge";
import OverDueIndicator from "../components/common/overDueIndicator";
import User from "../components/common/badge";
import Calendar from "../components/common/calendar";
import useIssue from "../hooks/useSingleIssueHook";
import useDocumentTitle from "../hooks/useDocumentTitleHook";
const IssueDetails = () => {
  const { issueId } = useParams();
  const { issue, isLoading, error } = useIssue(issueId!);
  useDocumentTitle("Issue detail page");
  if (isLoading) return <div>Loading.....</div>;
  if (error) return <div>Error:{error}</div>;
  if (!issue) return <div>Issue not found</div>;

  return (
    <div className={styles.issueDetailPage}>
      <div className={styles.card}>
        <div className={styles.badgeContainer}>
          <PriorityBadge priority={issue.priority} />
          <div>
            <button className={styles.editButton}>Update Status</button>
            <button className={styles.deletButton}>Delete</button>
            <p>{issue.project}</p>
          </div>
        </div>
        <div className={styles.headerContainer}>
          <h3 className={styles.issueHeader}>{issue.title}</h3>
        </div>
        <div className={styles.descriptionContainer}>
          <p>{issue.description}</p>
        </div>
        <div className={styles.cardBodyContainer}>
          <div className={styles.assigneeDiv}>
            <User />
            <p className={styles.creator}>{issue.assignee}</p>
          </div>
          <div className={styles.calendarDiv}>
            <Calendar />
            <p className={styles.datePara}>{issue.dueDate}</p>
            <OverDueIndicator dueDate={"2026-12-12"} status={issue.status} />
          </div>
        </div>
        <div className={styles.statusContainer}>
          <StatusBadge status={issue.status} />
        </div>
      </div>
    </div>
  );
};

export default IssueDetails;
