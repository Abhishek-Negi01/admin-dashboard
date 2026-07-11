import { memo } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { PublishToggle } from "@/components/products/PublishToggle";
import { useProductStatus } from "@/hooks/useProductStatus";
import {
  formatCurrency,
  getStockStatus,
  formatCategoryLabel,
} from "@/utils/formatters";

export const ProductCard = memo(function ProductCard({ product, isAdmin }) {
  const navigate = useNavigate();
  const { isPublished } = useProductStatus();
  const published = isPublished(product);
  const stockStatus = getStockStatus(product.stock);

  return (
    <Card
      padding="none"
      className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-md"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <div className="relative h-40 w-full overflow-hidden bg-surface-inset dark:bg-dark-surface-inset">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
        {isAdmin && (
          <div
            className="absolute right-2 top-2 rounded-full bg-surface/90 dark:bg-dark-surface/90 p-1 shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <PublishToggle product={product} />
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs font-medium text-ink-faint ">
          {formatCategoryLabel(product.category)}
        </p>
        <h3
          className="mt-0.5 truncate text-sm font-semibold text-ink dark:text-dark-ink"
          title={product.title}
        >
          {product.title}
        </h3>
        <p className="product-card__description mt-1 text-xs text-ink-soft dark:text-dark-ink-soft">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-semibold text-ink dark:text-dark-ink">
            {formatCurrency(product.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-ink-soft dark:text-dark-ink-soft">
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-3.5 w-3.5 text-warning"
            >
              <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6L10 1.5z" />
            </svg>
            {product.rating}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <Badge
            tone={
              stockStatus.key === "out-of-stock"
                ? "danger"
                : stockStatus.key === "low-stock"
                  ? "warning"
                  : "neutral"
            }
          >
            {stockStatus.label}
          </Badge>
          {!isAdmin ? (
            <Badge tone="success">Published</Badge>
          ) : (
            <Badge tone={published ? "success" : "neutral"}>
              {published ? "Published" : "Hidden"}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
});
