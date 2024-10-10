import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/stores/auth.store";

interface RequireAuthType {
  allowedRoles: number[];
}

const RequireAuth = ({ allowedRoles }: RequireAuthType) => {
  const authUser = useAuthStore.getState().authUser;
  const location = useLocation();
  if (!authUser?.roles || !authUser.roles.some((role) => allowedRoles.includes(role))) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
};

export default RequireAuth;
