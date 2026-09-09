import type { PostApiResponse,GetApiResponse } from "../types/types";
import { apiClient } from "./client";
import type { InputDataType } from "../pages/Authentication/signupPage";
export type SafeUserType = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const res = await apiClient<PostApiResponse<SafeUserType>>(
    "/api/auth/login",
    { method: "POST", body: JSON.stringify({ email, password }) },
  );
  return res;
};

export const signup = async (data: InputDataType) => {
  const res = await apiClient<PostApiResponse<SafeUserType>>(
    "/api/auth/signup",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
  return res;
};

export const getMe = async (token:string|null,options?:AbortSignal) => {
  const res = await apiClient<GetApiResponse<SafeUserType>>("/api/auth/me", {
    method: "GET",
    ...options,
    headers:{
      authorization:`Bearer ${token}`,

    }
  });
  return res.payload.data;
};
