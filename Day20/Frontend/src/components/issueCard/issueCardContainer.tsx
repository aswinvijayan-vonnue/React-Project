import { IssueCard } from "./issueCard";
import EmptyDiv from "../common/emptyState";
import styles from "./issueCard.module.css";
import { SortComponentRender } from "../sortComponent/sortComponent";
import type { PriorityType } from "../layouts/mainBody/mainBody";
import type { IssueType } from "../../types/types";
import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CreateForm from "../formComponent/formComponent";
export type IssueDataType = {
  id: string;
  title: string;
  description: string;
  project: string;
  status: IssueType;
  priority: PriorityType;
  dueDate: string;
  assignee: string;
};

export interface IssueListProp {
  issues: IssueDataType[];
  handleSelect: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  setSearchVal: (val: string) => void;
  handleCreate: (data: IssueDataType, isUpdate: boolean) => void;
}

export function IssueCardContainer({
  issues,
  handleSelect,
  handleSubmit,
  setSearchVal,
  handleCreate,
}: IssueListProp) {
  const [showOverlay, setshowOverlay] = useState<boolean>(false);
  const [ticket, setTicket] = useState<IssueDataType>();
  const navigate = useNavigate();
  const handleEditClick = (e:React.MouseEvent<HTMLButtonElement>,tck: IssueDataType) => {
    e.stopPropagation();
    setTicket(tck);
    setshowOverlay(true);
  };
  const handleDetailClick = (issueId: string) => {
    console.log("clicked");
    navigate(`/details/${issueId}`);
  };
  return (
    <section className={styles.cardContainerSection}>
      <h2 className={styles.issueContainerHeader}>Recent Issues</h2>
      <div className={styles.headingFieldContainer}>
        <div className={styles.createIssueDiv}>
          <button
            className={styles.createButton}
            onClick={() => {
              setshowOverlay(true);
              setTicket(undefined);
            }}
          >
            Create
          </button>
          {showOverlay && (
            <CreateForm
              handleCreate={handleCreate}
              setshowOverlay={setshowOverlay}
              ticket={null}
            />
          )}
        </div>
        <div className={styles.searchFieldContainer}>
          <form aria-label="search-field" onSubmit={handleSubmit}>
            <input
              type="text"
              aria-label="Search"
              id="Search"
              onChange={(e) => setSearchVal(e.target.value)}
            />
            <button type="submit" className={styles.searchButton}>
              Search
            </button>
            <button
              type="reset"
              className={styles.searchButton}
              onClick={() => setSearchVal("")}
            >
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
                description={issue.description}
                project={issue.project}
                status={issue.status}
                priority={issue.priority}
                dueDate={issue.dueDate}
                assignee={issue.assignee}
                onEdit={(e:React.MouseEvent<HTMLButtonElement>) => handleEditClick(e,issue)}
                onClick={() => handleDetailClick(issue.id)}
              />
            );
          })
        )}
      </div>
      {showOverlay && !!ticket && (
        <CreateForm
          handleCreate={handleCreate}
          setshowOverlay={setshowOverlay}
          ticket={ticket}
        />
      )}
    </section>
  );
}
