import { IssueCard } from "./issueCard";
import EmptyDiv from "../common/emptyState";
import styles from "./issueCard.module.css";
import { SortComponentRender } from "../sortComponent/sortComponent";
import type { PriorityType, StatusType } from "../layouts/mainBody/mainBody";
import type React from "react";
import { useState } from "react";
export type IssueDataType = {
  id: string;
  title: string;
  status: StatusType;
  priority: PriorityType;
  dueDate: string;
  assignee: string;
};

export interface IssueListProp {
  issues: IssueDataType[];
  handleSelect: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  setSearchVal: (val: string) => void;
  handleCreate: (data: IssueDataType) => void;
}

export function IssueCardContainer({
  issues,
  handleSelect,
  handleSubmit,
  setSearchVal,
  handleCreate,
}: IssueListProp) {
  const [showOverlay, setshowOverlay] = useState<boolean>(false);
  const [title, setTitle] = useState<string>();
  const [priority, setPriority] = useState<PriorityType>();
  const [assignee, setAssignee] = useState<string>();
  const [dueDate, setDueDate] = useState<string>();
  const issueSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newData = {
      id: String(Date.now()),
      title,
      assignee,
      dueDate,
      priority: priority ? priority : "MEDIUM",
      status: "IN-PROGRESS" as StatusType,
    };
    console.log(newData);
    handleCreate(newData as IssueDataType);
    setshowOverlay(false);
  };
  return (
    <section className={styles.cardContainerSection}>
      <h2 className={styles.issueContainerHeader}>Recent Issues</h2>
      <div className={styles.headingFieldContainer}>
        <div className={styles.createIssueDiv}>
          <button className={styles.createButton} onClick={() => setshowOverlay(true)}>Create</button>
          {showOverlay && (
            <div className={styles.overlayDiv}>
              <div className={styles.formContainer}>
                <div className={styles.closeDiv}>
                  <button
                    className={styles.closeButton}
                    onClick={() => setshowOverlay(false)}
                  >
                    X
                  </button>
                </div>
                <form onSubmit={issueSubmit}>
                  <label>
                    Issue*
                    <input
                      type="text"
                      name="title"
                      required
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </label>
                  <label>
                    Assignee*
                    <input
                      type="text"
                      required
                      onChange={(e) => setAssignee(e.target.value)}
                    />
                  </label>
                  <label>
                    Due Date*
                    <input
                      type="date"
                      required
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                  </label>
                  <div className={styles.labelContainer}>
                    <label htmlFor="priorityDiv">Priority</label>
                    <select
                      name="priority"
                      id="priorityDiv"
                      defaultValue="MEDIUM"
                      onChange={(e) =>
                        setPriority(e.target.value as PriorityType)
                      }
                      required
                    >
                      <option value="HIGH">High</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="LOW">Low</option>
                    </select>
                  </div>
                  <button type="submit" className={styles.createButton}>
                    Add
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
        <div className={styles.searchFieldContainer}>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              id="Search"
              onChange={(e) => setSearchVal(e.target.value)}
            />
            <button type="submit" className={styles.searchButton}>Search</button>
            <button type="reset"className={styles.searchButton} onClick={() => setSearchVal("")}>
              Clear
            </button>
          </form>
        </div>
        <div className={styles.sortFieldContainer}>
          <SortComponentRender
            issues={issues}
            handleSelect={handleSelect}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>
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
