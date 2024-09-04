import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/application/hooks/redux";

interface RequireAuthType {
  allowedRoles: number[];
}

const RequireAuth = ({ allowedRoles }: RequireAuthType) => {
  console.log("RequireAuth init");
  const { user } = useAppSelector((state) => state.user);
  console.log("RequireAuth user", user);
  const location = useLocation();
  if (!user?.roles || !user.roles.some((role) => allowedRoles.includes(role))) {
    console.log("No tiene permiso para acceder a esta ruta");
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  console.log("Outlet");
  return <Outlet />;
};

export default RequireAuth;
