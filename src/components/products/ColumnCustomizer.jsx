import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/common/Button";

export function ColumnCustomizer({ columns, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [draggedKey, setDraggedKey] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleVisibility = (key) => {
    onChange(
      columns.map((c) => (c.key === key ? { ...c, visible: !c.visible } : c)),
    );
  };

  const handleDragStart = (key) => setDraggedKey(key);

  const handleDragOver = (e, overKey) => {
    e.preventDefault();
    if (!draggedKey || draggedKey === overKey) return;

    const draggedIndex = columns.findIndex((c) => c.key === draggedKey);
    const overIndex = columns.findIndex((c) => c.key === overKey);
    if (draggedIndex === -1 || overIndex === -1) return;

    const reordered = [...columns];
    const [moved] = reordered.splice(draggedIndex, 1);
    reordered.splice(overIndex, 0, moved);
    onChange(reordered);
  };

  return (
    <div className="relative z-5" ref={containerRef}>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        Columns
      </Button>

      {isOpen && (
        <div
          role="menu"
          className="scale-in dropdown-panel absolute right-0 mt-2 w-64 rounded-xl border border-border bg-surface dark:bg-dark-surface-alt dark:border-dark-border shadow-lg p-2"
        >
          <p className="px-2 py-1 text-xs font-medium text-ink-soft dark:text-dark-ink-soft">
            Drag to reorder, click to toggle
          </p>
          {columns.map((col) => (
            <div
              key={col.key}
              draggable={!col.locked}
              onDragStart={() => handleDragStart(col.key)}
              onDragOver={(e) => handleDragOver(e, col.key)}
              onDragEnd={() => setDraggedKey(null)}
              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm ${col.locked ? "text-ink-faint cursor-not-allowed" : "text-ink dark:text-dark-ink cursor-move hover:bg-surface-inset dark:hover:bg-dark-surface-inset"}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-3.5 w-3.5 shrink-0"
              >
                <path
                  d="M8 6h.01M8 12h.01M8 18h.01M16 6h.01M16 12h.01M16 18h.01"
                  strokeLinecap="round"
                />
              </svg>
              <label className="flex flex-1 items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={col.visible}
                  disabled={col.locked}
                  onChange={() => toggleVisibility(col.key)}
                  className="rounded border-border"
                />
                {col.label}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
