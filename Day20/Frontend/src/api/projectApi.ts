import type { ApiResponse } from "../types/types";
import { apiClient } from "./client";
import type { ProjectRenderType } from "../types/types";
type ProjectApiResponse = {
  id: string;
  title: string;
  description: string;
  status: string;
  assignedTo: {
    name: string;
  };
};

export async function getAllProjects(signal?: AbortSignal) {
  const res = await apiClient<ApiResponse<ProjectApiResponse[]>>("/projects", {
    signal,
  });
  const data: ProjectRenderType[] = res.data.map((data) => {
    return {
      id: data.id,
      projectTitle: data.title,
      description: data.description,
      status: data.status,
      owner: data.assignedTo.name,
    };
  });
  return data;
}
