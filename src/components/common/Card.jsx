export function Card({ children, className = "", padding = "md", ...rest }) {
  const paddingClasses = {
    none: "",
    sm: "p-3",
    md: "p-5",
    lg: "p-6",
  };

  return (
    <div
      className={`
          rounded-xl border border-border bg-surface
          dark:bg-dark-surface-alt dark:border-dark-border
          ${paddingClasses[padding]} ${className}
        `}
      {...rest}
    >
      {children}
    </div>
  );
}
