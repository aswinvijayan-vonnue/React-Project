const BASE_URL = import.meta.env.VITE_BASE_URL;

export const apiClient = async<T>(endpoint: string, options?: RequestInit) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
    },
  });
  if(!response.ok) throw Error("Api error");
  return response.json() as T;
};


