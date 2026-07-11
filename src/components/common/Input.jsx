import { useId } from "react";

export function Input({
  label,
  error,
  hint,
  className = "",
  containerClassName = "",
  ...rest
}) {
  const generatedId = useId();
  const id = rest.id ?? generatedId;
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;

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
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId ?? hintId}
        className={`
          w-full rounded-lg border px-3.5 py-2 text-sm text-ink placeholder:text-ink-faint 
          bg-surface  focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary
          ${error ? "border-danger" : "border-border"} ${className}
        `}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
