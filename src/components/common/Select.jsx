import { useId } from "react";

export function Select({
  label,
  children,
  className = "",
  containerClassName = "",
  ...rest
}) {
  const generatedId = useId();
  const id = rest.id ?? generatedId;

  return (
    <div className={containerClassName}>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-ink dark:text-dark-ink"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        className={`
          w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-ink
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary
          ${className}
        `}
        {...rest}
      >
        {children}
      </select>
    </div>
  );
}
