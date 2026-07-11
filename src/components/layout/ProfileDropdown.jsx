import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { capitalize } from "@/utils/formatters";

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const { user, role, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="relative z-10" ref={containerRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-surface-inset dark:hover:bg-dark-surface-inset focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <img
          src={user?.image}
          alt=""
          className="h-8 w-8 rounded-full object-cover bg-surface-inset dark:bg-dark-surface-inset"
        />
        <span className="hidden sm:block text-sm font-medium text-ink dark:text-dark-ink">
          {user?.firstName}
        </span>
      </button>

      {isOpen && (
        <div
          role="menu"
          className="scale-in dropdown-panel absolute right-0 mt-2 w-56 rounded-xl border border-border bg-surface dark:bg-dark-surface-alt dark:border-dark-border shadow-lg py-1.5"
        >
          <div className="px-3.5 py-2 border-b border-border dark:border-dark-border">
            <p className="text-sm font-medium text-ink truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-ink-soft dark:text-dark-ink-soft truncate">
              {user?.email}
            </p>
            <p className="mt-1 text-xs font-medium text-primary">
              {capitalize(role)}
            </p>
          </div>

          <button
            role="menuitem"
            onClick={toggleTheme}
            className="flex w-full items-center justify-between px-3.5 py-2 text-sm text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset hover:text-ink dark:hover:text-dark-ink"
          >
            <span>Dark mode</span>
            <span
              className={`h-5 w-9 rounded-full transition-colors ${isDark ? "bg-primary" : "bg-surface-inset dark:bg-dark-surface-inset"} relative`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${isDark ? "translate-x-4" : "translate-x-0.5"}`}
              />
            </span>
          </button>

          <button
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center px-3.5 py-2 text-sm text-danger hover:bg-danger-soft dark:hover:bg-dark-surface-inset"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
