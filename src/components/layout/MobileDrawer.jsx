import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { permissions } from "@/utils/permissions";

export function MobileDrawer({ isOpen, onClose }) {
  const { role } = useAuth();

  // Lock body scroll while the drawer is open, and let Escape close it -
  // both are basic accessibility/UX expectations for any modal-like panel.
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navItems = [
    { to: "/products", label: "Products", show: true },
    {
      to: "/analytics",
      label: "Analytics",
      show: permissions.canViewAnalytics(role),
    },
  ].filter((item) => item.show);

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <div
        className="backdrop-enter absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        className="drawer-enter absolute left-0 top-0 h-full w-72 bg-surface dark:bg-dark-surface-alt p-4 shadow-lg"
        aria-label="Mobile navigation"
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="font-semibold text-ink">Admin Panel</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-ink-soft hover:bg-surface-inset focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => `
                block rounded-lg px-3 py-2.5 text-sm font-medium
                ${isActive ? "bg-primary-soft text-primary" : "text-ink-soft hover:bg-surface-inset hover:text-ink"}
              `}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
