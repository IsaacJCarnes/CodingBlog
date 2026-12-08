import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AuthRoute({ needsAdmin = false, navPath="/login" }) {
  const auth = useAuth();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  if (!auth.isAuthenticated || (needsAdmin && !auth.isAdmin)) {
    return <Navigate to={navPath} state={{ from: from }} replace />;
  }

  return <Outlet />;
}
