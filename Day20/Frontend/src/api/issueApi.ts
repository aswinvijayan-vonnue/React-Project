import type { IssueDataType } from "../components/issueCard/issueCardContainer";
import type { PriorityType } from "../components/layouts/mainBody/mainBody";
import type { IssueType } from "../types/types";
import type { ApiResponse } from "../types/types";
import { apiClient } from "./client";

type IssueApiResponse = {
  id: string;
  title: string;
  description: string;
  project: string;
  status: IssueType;
  priority: PriorityType;
  duedate: Date;
  raisedBy: {
    id: number;
    name: string;
  };
  relatedProject: {
    title: string;
  };
};

export async function getAllIssues(token: string | null, signal?: AbortSignal) {
  const res = await apiClient<ApiResponse<IssueApiResponse[]>>("/issues", {
    headers: {
      authorization: `Bearer ${token}`,
    },
    signal,
  });
  const data: IssueDataType[] = res.data.map((issue) => {
    const d = new Date(issue.duedate);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1);
    const dd = String(d.getDate()).padStart(2, "0");
    const updated = `${yyyy}-${mm}-${dd}`;
    return {
      id: issue.id,
      title: issue.title,
      description: issue.description,
      project: issue.relatedProject.title,
      assignee: issue.raisedBy.name,
      dueDate: updated,
      priority: issue.priority,
      status: issue.status,
    };
  });
  return data;
}

export async function getIssueById(
  id: string,
  token: string | null,
  signal?: AbortSignal,
) {
  const res = await apiClient<ApiResponse<IssueApiResponse>>(`/issues/${id}`, {
    signal,
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
  const issue = res.data;
  const d = new Date(issue.duedate);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1);
  const dd = String(d.getDate()).padStart(2, "0");
  const updated = `${yyyy}-${mm}-${dd}`;

  const data = {
    id: issue.id,
    title: issue.title,
    description: issue.description,
    project: issue.relatedProject.title,
    assignee: issue.raisedBy.name,
    dueDate: updated,
    priority: issue.priority,
    status: issue.status,
  };

  return data;
}
