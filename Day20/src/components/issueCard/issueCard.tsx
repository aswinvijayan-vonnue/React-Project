import styles from "./issueCard.module.css";
import Badge from "../common/badge";
export function IssueCard({
  title,
  creator,
  date,
}: {
  title: string;
  creator: string;
  date: string;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.headerContainer}>
        <Badge />
        <h3 className={styles.issueHeader}>{title}</h3>
      </div>
      <div className={styles.cardBodyContainer}>
        <p className={styles.creator}>{creator}</p>
        <p className={styles.datePara}>{date}</p>
      </div>
    </div>
  );
}
