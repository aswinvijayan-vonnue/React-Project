import { IssueCard } from "./issueCard";
import EmptyDiv from "../common/emptyState";
import styles from "./issueCard.module.css";

export function IssueCardContainer() {
  return (
    <section className={styles.cardContainerSection}>
      <h2 className={styles.issueContainerHeader}>Recent Issues</h2>
      <div className={styles.issueCardContainer}>
        <IssueCard title="Network issue" creator="Sarah" date="Jul 5, 2026" />
        <IssueCard
          title="Hardware Issue"
          creator="Kin Joh"
          date="Aug 15, 2026"
        />
        <IssueCard title="Software Issue" creator="Loh" date="Jul 5, 2024" />
        <IssueCard
          title="Unauthorized access"
          creator="Priya"
          date="Jan 21, 2026"
        />
      </div>
      <EmptyDiv />
    </section>
  );
}
