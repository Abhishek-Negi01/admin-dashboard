import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { permissions } from "@/utils/permissions";

const ICONS = {
  products: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path d="M20 7 12 3 4 7v10l8 4 8-4V7Z" strokeLinejoin="round" />
      <path d="M4 7l8 4 8-4M12 11v10" strokeLinejoin="round" />
    </svg>
  ),
  analytics: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path d="M4 20V10M12 20V4M20 20v-7" strokeLinecap="round" />
    </svg>
  ),
};

export function Sidebar({ collapsed, onToggleCollapse }) {
  const { role } = useAuth();

  const navItems = [
    { to: "/products", label: "Products", icon: ICONS.products, show: true },
    {
      to: "/analytics",
      label: "Analytics",
      icon: ICONS.analytics,
      show: permissions.canViewAnalytics(role),
    },
  ].filter((item) => item.show);

  return (
    <aside
      className={`
        sidebar hidden md:flex flex-col shrink-0 border-r border-border bg-surface
        dark:bg-dark-surface-alt dark:border-dark-border
        ${collapsed ? "sidebar--collapsed" : ""}
      `}
    >
      <div className="flex h-16 items-center gap-2 px-4 border-b border-border dark:border-dark-border">
        <div
          className="h-8 w-8 shrink-0 rounded-lg bg-primary"
          aria-hidden="true"
        />
        {!collapsed && (
          <span className="font-semibold text-ink dark:text-dark-ink truncate">
            Admin Panel
          </span>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `
              flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
              ${isActive ? "bg-primary-soft text-primary" : "text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset hover:text-ink dark:hover:text-dark-ink"}
            `}
            title={collapsed ? item.label : undefined}
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={onToggleCollapse}
        className="m-3 flex items-center justify-center rounded-lg border border-border py-2 text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`}
        >
          <path
            d="M15 6l-6 6 6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </aside>
  );
}
