const TONE_CLASSES = {
  success: "bg-success-soft text-success",
  danger: "bg-danger-soft text-danger",
  warning: "bg-warning-soft text-warning",
  neutral: "bg-surface-inset text-ink-soft",
  primary: "bg-primary-soft text-primary",
};

export function Badge({ children, tone = "neutral", className = "" }) {
  return (
    <span
      className={`
          inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
          ${TONE_CLASSES[tone]} ${className}
        `}
    >
      {children}
    </span>
  );
}
