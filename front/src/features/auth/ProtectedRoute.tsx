import { Navigate } from "react-router-dom";
import useAuth from "../../shared/hooks/useAuth";
import type { ProtectedRouteInterface } from "../../shared/interfaces/ProtectedRouteInterface";

const ProtectedRoute = ({ children, role }: ProtectedRouteInterface) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/forbidden" />;
  return children;
};

export default ProtectedRoute;
