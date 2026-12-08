import { useContext } from "react";
import { useLocation, Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../../context/AppProvider";

export default function AuthRoute({ needsAdmin = false, navPath="/login" }) {
  const auth = useContext(AuthContext);
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  if (!auth?.isAuthenticated || (needsAdmin && !auth?.isAdmin)) {
    return <Navigate to={navPath} state={{ from: from }} replace />;
  }

  return <Outlet />;
}
