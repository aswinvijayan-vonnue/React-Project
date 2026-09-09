export type SortType = "PRIORITY:HIGH-LOW" | "PRIORITY:LOW-HIGH" | "DUE";
export type RoleType = "MANAGER" | "DEVELOPER" | "GUEST";
export type IssueType = "IN_PROGRESS" | "COMPLETED";
export type UserInfoType = {
  id: string;
  name: string;
  role: RoleType;
  email: string;
  password: string;
};
export interface ApiResponse<T> {
  data: T;
}

export interface GetApiResponse<T> {
  success: boolean;
  message: string;
  payload: {
    data: T;
  };
}
export interface PostApiResponse<T> {
  success: boolean;
  message: string;
  payload: {
    data: T;
    token: string;
  };
}
export type ProjectRenderType = {
  id: string;
  projectTitle: string;
  description: string;
  status: string;
  owner: string;
};
