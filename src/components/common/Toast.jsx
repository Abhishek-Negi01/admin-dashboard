import { useToast } from "@/hooks/useToast";

const TONE_CLASSES = {
  success: "border-l-4 border-success bg-success-soft text-success",
  danger: "border-l-4 border-danger bg-danger-soft text-danger",
  warning: "border-l-4 border-warning bg-warning-soft text-warning",
  neutral: "border-l-4 border-primary bg-surface text-ink",
};

function Toast({ toast, onDismiss }) {
  return (
    <div
      role="status"
      className={`toast-enter flex items-start justify-between gap-3 rounded-lg px-4 py-3 shadow-lg text-sm font-medium ${TONE_CLASSES[toast.tone] ?? TONE_CLASSES.neutral}`}
    >
      <span>{toast.message}</span>
      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="text-current opacity-60 hover:opacity-100 focus-visible:outline focus-visible:outline-2"
      >
        ×
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={removeToast} />
      ))}
    </div>
  );
}
