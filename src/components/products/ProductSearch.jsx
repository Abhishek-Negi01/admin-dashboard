import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export function ProductSearch({ initialValue = "", onSearch }) {
  const [value, setValue] = useState(initialValue);
  const debouncedValue = useDebounce(value, 400);

  // Fires only after the debounce settles, not on every keystroke.
  useEffect(() => {
    onSearch(debouncedValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  // Keep the input in sync if the URL changes externally (e.g. browser
  // back button restoring a previous search term).
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <div className="relative">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search products by title..."
        aria-label="Search products"
        className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3.5 text-sm text-ink dark:text-dark-ink placeholder:text-ink-faint  focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      />
    </div>
  );
}
