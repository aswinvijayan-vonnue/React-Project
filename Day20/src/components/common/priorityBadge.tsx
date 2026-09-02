import styles from "./common.module.css";

export function PriorityBadge({
  priority,
}: {
  priority: "LOW" | "MEDIUM" | "HIGH";
}) {
  if (priority === "LOW")
    return (
      <span className={`${styles.priorityLow} ${styles.badgeBase}`}>
        {priority.toLowerCase()}
      </span>
    );
  else if (priority === "MEDIUM")
    return (
      <span className={`${styles.priorityMedium} ${styles.badgeBase}`}>
        {priority.toLowerCase()}
      </span>
    );
  else
    return (
      <span className={`${styles.priorityHigh} ${styles.badgeBase}`}>
        {priority.toLowerCase()}
      </span>
    );
}

export function StatusBadge({ status }: { status: "IN-PROGRESS" | "CLOSED" }) {
  if (status === "IN-PROGRESS")
    return (
      <span className={`${styles.statusBase} ${styles.statusProgress}`}>
        {status.toLowerCase()}
      </span>
    );
  else
    return (
      <span className={`${styles.statusBase} ${styles.statusClosed}`}>
        {status.toLowerCase()}
      </span>
    );
}
