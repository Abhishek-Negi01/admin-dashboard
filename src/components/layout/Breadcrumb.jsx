import { Link, useLocation } from "react-router-dom";

const LABELS = {
  products: "Products",
  analytics: "Analytics",
};

export function Breadcrumb({ productTitle = null }) {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join("/")}`;
    const isLast = index === segments.length - 1;
    const isIdSegment = /^\d+$/.test(segment);
    const label = isIdSegment
      ? (productTitle ?? "Details")
      : (LABELS[segment] ?? segment);
    return { path, label, isLast };
  });

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center text-sm text-ink-soft dark:text-dark-ink-soft"
    >
      <Link to="/products" className="hover:text-ink dark:hover:text-dark-ink">
        Home
      </Link>
      {crumbs.map((crumb) => (
        <span key={crumb.path} className="flex items-center">
          <span className="mx-2 text-ink-faint" aria-hidden="true">
            /
          </span>
          {crumb.isLast ? (
            <span
              className="font-medium text-ink dark:text-dark-ink"
              aria-current="page"
            >
              {crumb.label}
            </span>
          ) : (
            <Link
              to={crumb.path}
              className="hover:text-ink dark:hover:text-dark-ink"
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
