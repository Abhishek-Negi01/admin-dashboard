const VARIANT_CLASSES = {
  primary:
    "bg-primary text-white hover:bg-primary-hover focus-visible:outline-primary",
  secondary:
    "bg-surface dark:bg-dark-surface text-ink dark:text-dark-ink border border-border hover:bg-surface-inset dark:hover:bg-dark-surface-inset",
  danger: "bg-danger text-white hover:bg-red-700",
  ghost:
    "bg-transparent text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset hover:text-ink dark:hover:text-dark-ink",
};

const SIZE_CLASSES = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2 gap-2",
  lg: "text-base px-5 py-2.5 gap-2",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  icon = null,
  type = "button",
  className = "",
  ...rest
}) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`
          inline-flex items-center justify-center rounded-lg font-medium
          transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
          ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}
        `}
      {...rest}
    >
      {isLoading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {!isLoading && icon}
      {children}
    </button>
  );
}
