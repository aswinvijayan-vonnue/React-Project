import { createContext, useState, useEffect, type ReactNode } from "react";

export interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  handleLogin: (val: string) => void;
  handleRemoveToken: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  useEffect(() => {
    function getToken() {
      setToken(null);
      setIsLoading(true);
      const tok = sessionStorage.getItem("token");
      if (!tok) return null;
      const parsed = JSON.parse(atob(tok.split(".")[1]));
      const expiry = parsed.exp ? (parsed.exp as number) : null;
      if (!expiry) {
        sessionStorage.removeItem("token");
        return null;
      }
      const inMs = expiry * 1000;
      const now = Date.now();
      if (inMs < now) {
        sessionStorage.removeItem("token");
        return null;
      }
      setToken(tok);
      setIsLoading(false);
    }
    getToken();
  }, []);
  const handleLogin = (newToken: string) => {
    sessionStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const handleRemoveToken = () => {
    sessionStorage.removeItem("token");
    setToken(null);
  };

  const value = {
    token,
    isAuthenticated: !!token,
    isLoading,
    handleLogin,
    handleRemoveToken,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
