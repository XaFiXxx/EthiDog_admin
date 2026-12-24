import { Navigate, Outlet } from "react-router";
import { useAuth } from "../AuthContext";

export default function AdminRoute() {
  const { user } = useAuth();

  if (user?.role !== "Admin") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
