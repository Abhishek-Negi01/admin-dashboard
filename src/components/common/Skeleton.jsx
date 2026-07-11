export function SkeletonLine({ className = "" }) {
  return <div className={`skeleton h-4 w-full ${className}`} />;
}

export function SkeletonBlock({ className = "" }) {
  return <div className={`skeleton ${className}`} />;
}

export function SkeletonTableRow({ columns = 6 }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <SkeletonLine />
        </td>
      ))}
    </tr>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border p-4 space-y-3">
      <SkeletonBlock className="h-40 w-full rounded-lg" />
      <SkeletonLine className="w-3/4" />
      <SkeletonLine className="w-1/2" />
      <div className="flex justify-between pt-1">
        <SkeletonLine className="w-1/4" />
        <SkeletonLine className="w-1/4" />
      </div>
    </div>
  );
}
