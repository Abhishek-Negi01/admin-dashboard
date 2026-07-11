import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-alt dark:bg-dark-surface px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-primary" aria-hidden="true" />
          <span className="text-lg font-semibold text-ink dark:text-dark-ink">
            Admin Panel
          </span>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
