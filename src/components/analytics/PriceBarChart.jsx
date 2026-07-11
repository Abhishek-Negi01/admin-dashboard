import { Card } from "@/components/common/Card";
import { formatCurrency, formatCategoryLabel } from "@/utils/formatters";

export function PriceBarChart({ data }) {
  const width = 560;
  const height = 240;
  const padding = { top: 10, right: 10, bottom: 60, left: 10 };
  const chartHeight = height - padding.top - padding.bottom;
  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const barWidth = (width - padding.left - padding.right) / data.length;

  return (
    <Card>
      <h3 className="text-sm font-semibold text-ink dark:text-dark-ink">
        Average Price by Category
      </h3>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-4 w-full"
        role="img"
        aria-label="Average price by category bar chart"
      >
        {data.map((d, i) => {
          const barHeight = (d.value / maxValue) * chartHeight;
          const x = padding.left + i * barWidth;
          const y = padding.top + (chartHeight - barHeight);

          return (
            <g key={d.label}>
              <rect
                x={x + barWidth * 0.15}
                y={y}
                width={barWidth * 0.7}
                height={barHeight}
                rx="4"
                fill="var(--color-primary)"
                opacity={0.85}
              >
                <title>{`${formatCategoryLabel(d.label)}: ${formatCurrency(d.value)}`}</title>
              </rect>
              <text
                x={x + barWidth / 2}
                y={height - padding.bottom + 16}
                textAnchor="end"
                transform={`rotate(-40 ${x + barWidth / 2} ${height - padding.bottom + 16})`}
                fontSize="9"
                fill="var(--color-ink-soft)"
              >
                {formatCategoryLabel(d.label).slice(0, 14)}
              </text>
              <text
                x={x + barWidth / 2}
                y={y - 4}
                textAnchor="middle"
                fontSize="9"
                fill="var(--color-ink)"
              >
                {formatCurrency(d.value)}
              </text>
            </g>
          );
        })}
      </svg>
    </Card>
  );
}
