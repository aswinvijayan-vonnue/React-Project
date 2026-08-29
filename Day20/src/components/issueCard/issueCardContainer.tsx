import { IssueCard } from "./issueCard";
import EmptyDiv from "../common/emptyState";
import styles from "./issueCard.module.css";
import issueData from "../../Data/issues.json";
type IssueData = {
  id: string;
  title: string;
  status: "IN-PROGRESS" | "CLOSED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  dueDate: string;
  assignee: string;
};
const issues = issueData as IssueData[];

export function IssueCardContainer() {
  if (issueData.length === 0) return <EmptyDiv />;
  else
    return (
      <section className={styles.cardContainerSection}>
        <h2 className={styles.issueContainerHeader}>Recent Issues</h2>
        <div className={styles.issueCardContainer}>
          {issues.length == 0 ? (
            <EmptyDiv />
          ) : (
            issues.map((issue) => {
              return (
                <IssueCard
                  key={issue.id}
                  title={issue.title}
                  status={issue.status}
                  priority={issue.priority}
                  dueDate={issue.dueDate}
                  assignee={issue.assignee}
                />
              );
            })
          )}
        </div>
      </section>
    );
}
