import { useEffect, useRef, useState } from "react";

const INITIAL_NOTIFICATIONS = [
  { id: 1, message: "Low stock alert on 3 products", read: false },
  { id: 2, message: "Weekly analytics summary is ready", read: false },
  { id: 3, message: "Product catalog synced successfully", read: true },
];

export function NotificationsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const containerRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="relative z-10" ref={containerRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
        className="relative rounded-lg p-2 text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset hover:text-ink dark:hover:text-dark-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
        >
          <path
            d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 0 0-4-5.7V5a2 2 0 1 0-4 0v.3A6 6 0 0 0 6 11v3.2a2 2 0 0 1-.6 1.4L4 17h5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9 17a3 3 0 0 0 6 0" strokeLinecap="round" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-danger" />
        )}
      </button>

      {isOpen && (
        <div
          role="menu"
          className="scale-in dropdown-panel absolute right-0 mt-2 w-72 rounded-xl border border-border bg-surface dark:bg-dark-surface-alt dark:border-dark-border shadow-lg"
        >
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-border dark:border-dark-border">
            <span className="text-sm font-semibold text-ink dark:text-dark-ink">
              Notifications
            </span>
            <button
              onClick={markAllRead}
              className="text-xs font-medium text-primary hover:underline"
            >
              Mark all read
            </button>
          </div>
          {notifications.length === 0 ? (
            <p className="px-3.5 py-4 text-sm text-ink-soft dark:text-dark-ink-soft">
              You're all caught up.
            </p>
          ) : (
            <ul>
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className={`flex items-start gap-2 px-3.5 py-2.5 text-sm border-b border-border dark:border-dark-border last:border-0 ${n.read ? "text-ink-soft dark:text-dark-ink-soft" : "text-ink dark:text-dark-ink font-medium"}`}
                >
                  {!n.read && (
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  )}
                  <span className={n.read ? "ml-3.5" : ""}>{n.message}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
