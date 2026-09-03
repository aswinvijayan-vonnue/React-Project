import style from "./sidebarComponent.module.css";
import { FilterComponent } from "../../sortComponent/sortComponent";
import React from "react";
import type { PriorityType } from "../mainBody/mainBody";
import type { IssueType } from "../../../types/types";
export interface FilterComponentProp {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  statusFilter: IssueType[];
  priorityFilter: PriorityType[];
  path:string;
}

export function SideBar({
  handleChange,
  handleClick,
  statusFilter,
  priorityFilter,
  path
}: FilterComponentProp) {
  return (
    <div className={style.sideBar}>
      <div className={style.navContainer}>
        {path==='/issues'&&(<FilterComponent
          handleChange={handleChange}
          handleClick={handleClick}
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          path={path}
        />)}
      </div>
    </div>
  );
}
