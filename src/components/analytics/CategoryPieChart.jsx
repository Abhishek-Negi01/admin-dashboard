import { Card } from "@/components/common/Card";

const COLORS = [
  "#4f46e5",
  "#7c3aed",
  "#2563eb",
  "#0891b2",
  "#16a34a",
  "#d97706",
  "#dc2626",
  "#db2777",
  "#65a30d",
  "#0284c7",
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

export function CategoryPieChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const size = 220;
  const radius = 100;
  const center = size / 2;

  let cumulativeAngle = 0;
  const slices = data.map((d, i) => {
    const angle = total > 0 ? (d.value / total) * 360 : 0;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;
    return {
      ...d,
      path: describeArc(center, center, radius, startAngle, endAngle),
      color: COLORS[i % COLORS.length],
    };
  });

  return (
    <Card>
      <h3 className="text-sm font-semibold text-ink dark:text-dark-ink">
        Category Distribution
      </h3>
      <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="h-52 w-52 shrink-0"
          role="img"
          aria-label="Category distribution pie chart"
        >
          {slices.map((slice) => (
            <path key={slice.label} d={slice.path} fill={slice.color}>
              <title>{`${slice.label}: ${slice.value}`}</title>
            </path>
          ))}
        </svg>
        <ul className="w-full space-y-1.5 text-xs">
          {slices.slice(0, 8).map((slice) => (
            <li
              key={slice.label}
              className="flex items-center justify-between gap-2"
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: slice.color }}
                  aria-hidden="true"
                />
                <span className="truncate text-ink-soft dark:text-dark-ink-soft">
                  {slice.label}
                </span>
              </span>
              <span className="shrink-0 font-medium text-ink dark:text-dark-ink">
                {slice.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
