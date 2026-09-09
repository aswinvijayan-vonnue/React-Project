import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../hooks/sessionHook";

const ProtctedRoute = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login"></Navigate>;
  return <Outlet />;
};

export default ProtctedRoute;
