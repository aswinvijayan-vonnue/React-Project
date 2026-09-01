import style from "./mainBody.module.css";
import { SideBar } from "../sidebar/sidebarComponent";
import { IssueCardContainer } from "../../issueCard/issueCardContainer";
import ProjectSession from "../../projectCard/projectCardContainer";
import React, { useState, useMemo } from "react";
import { filterIssue } from "../../../utils/filterIssue";
import { sortIssue } from "../../../utils/filterIssue";
import issueData from "../../../Data/issues.json";
import type { SortType } from "../../../types/types.js";
import type { IssueDataType } from "../../issueCard/issueCardContainer";
export type StatusType = "IN-PROGRESS" | "CLOSED";
export type PriorityType = "LOW" | "MEDIUM" | "HIGH";
const issues = issueData as IssueDataType[];
export function MainBody() {
  const [statusFilter, setStatusFilter] = useState<StatusType[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<PriorityType[]>([]);
  const [sortBy, setSortBy] = useState<SortType>("DUE");
  const [searchVal, setSearchVal] = useState("");
  const [data, setData] = useState<IssueDataType[]>(issues);
  const handleCreate = (newIssue: IssueDataType,isUpdate:boolean) => {
   if(isUpdate){
    setData((prevData)=>{
      const updated=prevData.map((item)=>item.id===newIssue.id ? newIssue : item);
      return updated;
    });
   }else 
    setData((prevData) => [...prevData, newIssue]);
  };
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const field = e.currentTarget.getAttribute("name");
    if (field === "status") setStatusFilter([]);
    else if (field === "priority") setPriorityFilter([]);
  };
  const filteredData = useMemo(() => {
    return filterIssue(
      {
        ...(statusFilter.length > 0 && { status: statusFilter }),
        ...(priorityFilter.length > 0 && { priority: priorityFilter }),
        ...(searchVal.length > 0 && { searchData: searchVal }),
      },
      data,
    );
  }, [statusFilter, priorityFilter, searchVal, data]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const checked = e.target.checked;
    if (name === "status") {
      const value = e.target.value as StatusType;
      setStatusFilter((prev) => {
        const updated = checked
          ? [...prev, value]
          : prev.filter((val) => val !== value);
        return updated;
      });
    } else if (name === "priority") {
      const value = e.target.value as PriorityType;
      setPriorityFilter((prev) => {
        const updated = checked
          ? [...prev, value]
          : prev.filter((val) => val !== value);
        return updated;
      });
    }
  };
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as SortType);
  };

  const updatedData = useMemo(() => {
    return sortIssue(sortBy, filteredData);
  }, [sortBy, filteredData]);
  return (
    <div className={style.main}>
      <SideBar
        handleChange={handleChange}
        handleClick={handleClick}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
      />
      <div className={style.centralMain}>
        <ProjectSession />
        <IssueCardContainer
          issues={updatedData}
          handleSelect={handleSelect}
          handleSubmit={handleSubmit}
          setSearchVal={setSearchVal}
          handleCreate={handleCreate}
        />
      </div>
    </div>
  );
}
