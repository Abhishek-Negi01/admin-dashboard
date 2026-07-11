import { Card } from "@/components/common/Card";

export function StatsCard({ label, value, icon = null, tone = "primary" }) {
  const toneClasses = {
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    danger: "bg-danger-soft text-danger",
    warning: "bg-warning-soft text-warning",
  };

  return (
    <Card className="flex items-center gap-4">
      {icon && (
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${toneClasses[tone]}`}
        >
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-xs font-medium text-ink-soft dark:text-dark-ink-soft truncate">
          {label}
        </p>
        <p className="mt-0.5 text-xl font-semibold text-ink dark:text-dark-ink truncate">
          {value}
        </p>
      </div>
    </Card>
  );
}
