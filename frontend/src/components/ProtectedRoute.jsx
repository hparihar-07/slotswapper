import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

export default function ProtectedRoute({ redirectTo = "/login" }) {
  const { token } = useAuthStore();
  return token ? <Outlet /> : <Navigate to={redirectTo} replace />;
}
