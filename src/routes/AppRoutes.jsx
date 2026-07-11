import { Routes, Route, Navigate } from "react-router-dom";
import { AuthLayout } from "@/layouts/AuthLayout";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { ROLES } from "@/utils/constants";
import Login from "@/pages/Login";
import ProductsList from "@/pages/ProductsList";
import ProductDetail from "@/pages/ProductDetail";
import Analytics from "@/pages/Analytics";
import NotFound from "@/pages/NotFound";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/products" element={<ProductsList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute requiredRole={ROLES.ADMIN}>
              <Analytics />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/" element={<Navigate to="/products" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
