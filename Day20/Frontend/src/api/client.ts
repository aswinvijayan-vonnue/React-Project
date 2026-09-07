// import useAuth from "../hooks/sessionHook";
const BASE_URL = import.meta.env.VITE_BASE_URL;

export const apiClient = async <T>(endpoint: string, options?: RequestInit) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': "application/json",
      ...options?.headers,
    },
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw Error(errorData.message);
  }
  return response.json() as T;
};
