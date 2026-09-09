import { useContext } from "react";
import { AuthContext } from "../components/protectedRoute/authContext";

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("Error occured");
  return context;
};

export default useAuth;
