import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

/**
 * Wraps a route element. Redirects to /login if not authenticated
 * (preserving the attempted URL so login can send them back), and
 * redirects to /products if authenticated but missing the required
 * role - e.g. a "user" trying to hit /analytics directly by URL.
 */
export function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/products" replace />;
  }

  return children;
}
