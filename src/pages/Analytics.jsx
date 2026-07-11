import { useAnalytics } from "@/hooks/useAnalytics";
import { StatsCard } from "@/components/analytics/StatsCard";
import { CategoryPieChart } from "@/components/analytics/CategoryPieChart";
import { PriceBarChart } from "@/components/analytics/PriceBarChart";
import { RatingLineChart } from "@/components/analytics/RatingLineChart";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { SkeletonBlock, SkeletonLine } from "@/components/common/Skeleton";
import { EmptyState } from "@/components/common/EmptyState";
import { formatCurrency, formatCategoryLabel } from "@/utils/formatters";

export default function Analytics() {
  const {
    totalProducts,
    publishedCount,
    hiddenCount,
    avgRating,
    avgPrice,
    totalInventoryValue,
    outOfStockCount,
    categoryDistribution,
    avgPriceByCategory,
    avgRatingByCategory,
    topRatedProducts,
    loading,
    error,
  } = useAnalytics();

  if (error) {
    return <EmptyState title="Couldn't load analytics" description={error} />;
  }

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-20 rounded-xl" />
          ))}
        </div>
        <SkeletonLine className="h-64" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink dark:text-dark-ink">
          Analytics
        </h1>
        <p className="text-sm text-ink-soft dark:text-dark-ink-soft">
          Store-wide product statistics.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard
          label="Total Products"
          value={totalProducts}
          tone="primary"
        />
        <StatsCard label="Published" value={publishedCount} tone="success" />
        <StatsCard label="Hidden" value={hiddenCount} tone="warning" />
        <StatsCard label="Out of Stock" value={outOfStockCount} tone="danger" />
        <StatsCard
          label="Average Rating"
          value={avgRating.toFixed(2)}
          tone="primary"
        />
        <StatsCard
          label="Average Price"
          value={formatCurrency(avgPrice)}
          tone="primary"
        />
        <StatsCard
          label="Inventory Value"
          value={formatCurrency(totalInventoryValue)}
          tone="success"
        />
        <StatsCard
          label="Categories"
          value={categoryDistribution.length}
          tone="primary"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CategoryPieChart data={categoryDistribution} />
        <PriceBarChart data={avgPriceByCategory} />
      </div>

      <RatingLineChart data={avgRatingByCategory} />

      <Card>
        <h3 className="text-sm font-semibold text-ink dark:text-dark-ink">
          Top Rated Products
        </h3>
        <ul className="mt-4 divide-y divide-border dark:divide-dark-border">
          {topRatedProducts.map((p) => (
            <li key={p.id} className="flex items-center gap-3 py-3">
              <img
                src={p.thumbnail}
                alt=""
                loading="lazy"
                className="h-10 w-10 rounded-lg object-cover bg-surface-inset dark:bg-dark-surface-inset"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink dark:text-dark-ink">
                  {p.title}
                </p>
                <p className="text-xs text-ink-soft dark:text-dark-ink-soft">
                  {formatCategoryLabel(p.category)}
                </p>
              </div>
              <Badge tone="primary">★ {p.rating}</Badge>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
