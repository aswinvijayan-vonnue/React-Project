import type {
  PriorityType,
} from "../components/layouts/mainBody/mainBody";
import type { IssueType } from "../types/types.js";
import type { IssueDataType } from "../components/issueCard/issueCardContainer";
import type { SortType } from "../types/types.js";

interface filterType {
  status?: IssueType[];
  priority?: PriorityType[];
  searchData?: string;
}

export function filterIssue(filter: filterType,issues:IssueDataType[]) {
  const updated = issues.filter((issue) => {
    if (filter.status && !filter.status.includes(issue.status as IssueType))
      return false;
    if (
      filter.priority &&
      !filter.priority.includes(issue.priority as PriorityType)
    )
      return false;
    if (
      filter.searchData &&
      !issue.title.toLowerCase().includes(filter.searchData.toLowerCase())
    )
      return false;
    return true;
  });
  return updated;
}

export function sortIssue(sort: SortType, data: IssueDataType[]) {
  const prioWeight: Record<PriorityType, number> = {
    LOW: 1,
    MEDIUM: 2,
    HIGH: 3,
  };
  if (sort == "PRIORITY:HIGH-LOW") {
    const res = [...data].sort((a, b) => {
      return prioWeight[b.priority] - prioWeight[a.priority];
    });
    return res;
  } else if (sort == "PRIORITY:LOW-HIGH") {
    const res = [...data].sort((a, b) => {
      return prioWeight[a.priority] - prioWeight[b.priority];
    });
    return res;
  } else if (sort === "DUE") {
    const res = [...data].sort((a, b) => {
      const aTime = new Date(a.dueDate).getTime();
      const bTime = new Date(b.dueDate).getTime();
      return aTime - bTime;
    });
    return res;
  }
  return [];
}
