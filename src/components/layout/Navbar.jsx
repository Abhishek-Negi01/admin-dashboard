import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { NotificationsDropdown } from "@/components/layout/NotificationsDropdown";
import { ProfileDropdown } from "@/components/layout/ProfileDropdown";

export function Navbar({ onOpenMobileMenu, productTitle }) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border dark:border-dark-border bg-surface dark:bg-dark-surface-alt px-4 md:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="md:hidden rounded-lg p-2 text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
          >
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
        <div className="min-w-0 truncate">
          <Breadcrumb productTitle={productTitle} />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <NotificationsDropdown />
        <ProfileDropdown />
      </div>
    </header>
  );
}
