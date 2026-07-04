import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SkeletonBlock } from "./Skeletons";

export default function ProtectedRoute({
  requireAdmin = false,
  requireCustomer = false,
  children,
}) {
  const location = useLocation();
  const { bootstrapped, isAuthenticated, isAdmin, isCustomer } = useAuth();

  if (!bootstrapped) {
    return (
      <div className="container" style={{ padding: "3rem 0" }}>
        <div className="card">
          <div className="skeleton-stack">
            <SkeletonBlock className="skeleton-line" />
            <SkeletonBlock className="skeleton-line skeleton-line-sm" />
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    const loginRoute = requireAdmin ? "/admin/login" : "/account/auth";
    return <Navigate to={loginRoute} replace state={{ from: location.pathname }} />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (requireCustomer && !isCustomer) {
    return <Navigate to={isAdmin ? "/admin" : "/"} replace />;
  }

  return children;
}
