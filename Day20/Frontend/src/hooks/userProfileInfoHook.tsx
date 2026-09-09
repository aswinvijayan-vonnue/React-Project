import { useState, useEffect } from "react";
import { getMe } from "../api/authApi";
import useAuth from "./sessionHook";
import type { SafeUserType } from "../api/authApi";

const GetUserInfo = () => {
  const [user, setUser] = useState<SafeUserType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const { token } = useAuth();
  useEffect(() => {
    const controller = new AbortController();
    const fetchUser = async () => {
      setIsLoading(true);
      setError("");
      try {
        const res = await getMe(token, controller.signal);
        setUser(res);
      } catch (error) {
        if (error instanceof Error) {
          if (error.name === "AbortError") return;
          else setError(error.message);
        }
      } finally {
        setIsLoading(false);
      }
      return () => controller.abort();
    };
    fetchUser();
  }, [token]);

  return {user, isLoading, error};
};

export default GetUserInfo;
