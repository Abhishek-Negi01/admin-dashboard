import { Link } from "react-router-dom";
import { Button } from "@/components/common/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center bg-surface-alt dark:bg-dark-surface">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-soft">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to="/products" className="mt-6">
        <Button>Back to Products</Button>
      </Link>
    </div>
  );
}
