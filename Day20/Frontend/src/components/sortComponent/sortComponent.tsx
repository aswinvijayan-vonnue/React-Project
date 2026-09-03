import styles from "./sortComponent.module.css";
import type { FilterComponentProp } from "../layouts/sidebar/sidebarComponent";
import type { IssueDataType} from "../issueCard/issueCardContainer";
export interface SortComponentProp {
  issues: IssueDataType[];
  handleSelect: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

export function SortComponentRender({ handleSelect }: SortComponentProp) {
  return (
    <div className={styles.sortDiv}>
      <form>
        <label htmlFor="sort"></label>
        <select
          name="sortBy"
          id="sort"
          className={styles.sortField}
          onChange={handleSelect}
          defaultValue="DUE"
        >
          <option value="PRIORITY:HIGH-LOW">Priority: High to Low</option>
          <option value="PRIORITY:LOW-HIGH">Priority: Low to High</option>
          <option value="DUE">Recently duing first</option>
        </select>
      </form>
    </div>
  );
}

export function FilterComponent({
  handleChange,
  handleClick,
  statusFilter,
  priorityFilter,
}: FilterComponentProp) {
  return (
    <div className={styles.filterComponentContainer}>
      <h3 className={styles.filterHeader}>Filter Fields</h3>
      <div className={styles.filterContainer}>
        <p className={styles.tagName}>Status</p>
        <label className={styles.inputContainer}>
          <input
            type="checkbox"
            name="status"
            value="IN_PROGRESS"
            onChange={handleChange}
            className={styles.checkBoxStyle}
            checked={statusFilter.includes("IN_PROGRESS")}
          />
          <span className={styles.checkbox_box}></span>
          In-Progress
        </label>
        <label className={styles.inputContainer}>
          <input
            type="checkbox"
            name="status"
            value="COMPLETED"
            onChange={handleChange}
            className={styles.checkBoxStyle}
            checked={statusFilter.includes("COMPLETED")}
          />
          <span className={styles.checkbox_box}></span>
          Completed
        </label>
        <button
          className={styles.clearButton}
          name="status"
          onClick={handleClick}
        >
          Clear Status Filter
        </button>
      </div>
      <div className={styles.filterContainer}>
        <p className={styles.tagName}>Priority</p>
        <label className={styles.inputContainer}>
          <input
            type="checkbox"
            className={styles.checkBoxStyle}
            onChange={handleChange}
            name="priority"
            value="LOW"
            checked={priorityFilter.includes("LOW")}
          />
          <span className={styles.checkbox_box}></span>
          Low
        </label>
        <label className={styles.inputContainer}>
          <input
            type="checkbox"
            name="priority"
            value="MEDIUM"
            onChange={handleChange}
            className={styles.checkBoxStyle}
            checked={priorityFilter.includes("MEDIUM")}
          />
          <span className={styles.checkbox_box}></span>
          Medium
        </label>
        <label className={styles.inputContainer}>
          <input
            type="checkbox"
            name="priority"
            value="HIGH"
            onChange={handleChange}
            className={styles.checkBoxStyle}
            checked={priorityFilter.includes("HIGH")}
          />
          <span className={styles.checkbox_box}></span>
          High
        </label>
        <button
          className={styles.clearButton}
          name="priority"
          onClick={handleClick}
        >
          Clear Priority Filter
        </button>
      </div>
    </div>
  );
}
