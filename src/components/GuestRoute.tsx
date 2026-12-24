import { Navigate, Outlet } from "react-router";
import { useAuth } from "../AuthContext";

export default function GuestRoute() {
  const { user } = useAuth();

  return user?.role === "Admin" ? <Navigate to="/" replace /> : <Outlet />;
}
