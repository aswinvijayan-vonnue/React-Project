export type SortType = "PRIORITY:HIGH-LOW" | "PRIORITY:LOW-HIGH" | "DUE";
export type RoleType = "MANAGER" | "DEVELOPER";
export type UserInfoType = {
  id: string;
  name: string;
  role: RoleType;
  email: string;
  password:string;
};
