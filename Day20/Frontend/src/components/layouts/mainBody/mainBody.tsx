import { Outlet,useLocation } from "react-router-dom";
import style from "./mainBody.module.css";
import { SideBar } from "../sidebar/sidebarComponent";
import React from "react";
import type { IssueType } from "../../../types/types";
export type StatusType = "IN-PROGRESS" | "CLOSED";
export type PriorityType = "LOW" | "MEDIUM" | "HIGH";
interface MainBodyProp {
  handleChange: (e: React.ChangeEvent<HTMLInputElement, Element>) => void;
  handleClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  statusFilter: IssueType[];
  priorityFilter: PriorityType[];
}
export function MainBody({
  handleChange,
  handleClick,
  statusFilter,
  priorityFilter,
}: MainBodyProp) {
  const currentPath=useLocation();
  return (
    <div className={style.main}>
      <SideBar
        handleChange={handleChange}
        handleClick={handleClick}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        path={currentPath.pathname}
      />
      <div className={style.centralMain}>
        <Outlet/>
      </div>
    </div>
  );
}
