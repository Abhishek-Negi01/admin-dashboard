export function EmptyState({ icon = null, title, description, action = null }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      {icon && (
        <div className="mb-4 h-12 w-12 flex items-center justify-center rounded-full bg-surface-inset text-ink-faint ">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-ink dark:text-dark-ink">
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm text-ink-soft dark:text-dark-ink-soft">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
