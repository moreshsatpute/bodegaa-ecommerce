import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export default function AdminProtectedRoute() {
  const { adminToken } = useSelector((s) => s.auth);
  return adminToken ? <Outlet /> : <Navigate to="/admin/login" />;
}
