export type SortType = "PRIORITY:HIGH-LOW" | "PRIORITY:LOW-HIGH" | "DUE";
export type RoleType = "MANAGER" | "DEVELOPER";
export type IssueType="IN_PROGRESS"| "COMPLETED"
export type UserInfoType = {
  id: string;
  name: string;
  role: RoleType;
  email: string;
  password:string;
};
export interface ApiResponse<T>{
    data:T

}
export type ProjectRenderType = {
  id: string;
  projectTitle: string;
  description: string;
  status: string;
  owner: string;
};
