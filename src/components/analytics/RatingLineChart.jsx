import { Card } from "@/components/common/Card";
import { formatCategoryLabel } from "@/utils/formatters";

export function RatingLineChart({ data }) {
  const width = 560;
  const height = 220;
  const padding = { top: 15, right: 15, bottom: 55, left: 30 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const maxRating = 5;

  const points = data.map((d, i) => {
    const x = padding.left + (i / Math.max(data.length - 1, 1)) * chartWidth;
    const y = padding.top + chartHeight - (d.value / maxRating) * chartHeight;
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const gridLines = [0, 1, 2, 3, 4, 5];

  return (
    <Card>
      <h3 className="text-sm font-semibold text-ink dark:text-dark-ink">
        Average Rating by Category
      </h3>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-4 w-full"
        role="img"
        aria-label="Average rating by category line chart"
      >
        {gridLines.map((g) => {
          const y = padding.top + chartHeight - (g / maxRating) * chartHeight;
          return (
            <g key={g}>
              <line
                x1={padding.left}
                x2={width - padding.right}
                y1={y}
                y2={y}
                stroke="var(--color-border)"
                strokeWidth="1"
              />
              <text
                x={padding.left - 8}
                y={y + 3}
                textAnchor="end"
                fontSize="9"
                fill="var(--color-ink-soft)"
              >
                {g}
              </text>
            </g>
          );
        })}

        <path
          d={linePath}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2"
        />

        {points.map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="3.5" fill="var(--color-primary)">
              <title>{`${formatCategoryLabel(p.label)}: ${p.value.toFixed(2)}`}</title>
            </circle>
            <text
              x={p.x}
              y={height - padding.bottom + 16}
              textAnchor="end"
              transform={`rotate(-40 ${p.x} ${height - padding.bottom + 16})`}
              fontSize="9"
              fill="var(--color-ink-soft) "
            >
              {formatCategoryLabel(p.label).slice(0, 14)}
            </text>
          </g>
        ))}
      </svg>
    </Card>
  );
}
