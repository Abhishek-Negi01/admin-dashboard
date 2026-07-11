import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/common/Badge";
import { PublishToggle } from "@/components/products/PublishToggle";
import { SkeletonTableRow } from "@/components/common/Skeleton";
import { useProductStatus } from "@/hooks/useProductStatus";
import {
  formatCurrency,
  getStockStatus,
  formatCategoryLabel,
} from "@/utils/formatters";

// Wrapped in React.memo: a row only needs to re-render if its own
// product data changes, not when a sibling row's publish toggle fires
// or when the parent re-renders for an unrelated reason (e.g. search
// input keystrokes before the debounce settles).
const ProductRow = memo(function ProductRow({
  product,
  columns,
  isAdmin,
  onClick,
}) {
  const { isPublished } = useProductStatus();
  const published = isPublished(product);
  const stockStatus = getStockStatus(product.stock);

  const cellRenderers = {
    image: (
      <img
        src={product.thumbnail}
        alt=""
        loading="lazy"
        className="h-10 w-10 rounded-lg object-cover bg-surface-inset"
      />
    ),
    title: (
      <span
        className="table-cell--truncate font-medium text-ink dark:text-dark-ink"
        title={product.title}
      >
        {product.title}
      </span>
    ),
    category: (
      <span className="text-ink-soft dark:text-dark-ink-soft">
        {formatCategoryLabel(product.category)}
      </span>
    ),
    brand: (
      <span className="text-ink-soft dark:text-dark-ink-soft">
        {product.brand || "—"}
      </span>
    ),
    price: (
      <span className="font-medium text-ink dark:text-dark-ink">
        {formatCurrency(product.price)}
      </span>
    ),
    rating: (
      <span className="inline-flex items-center gap-1 text-ink-soft dark:text-dark-ink-soft">
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-3.5 w-3.5 text-warning"
        >
          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6L10 1.5z" />
        </svg>
        {product.rating}
      </span>
    ),
    stock: (
      <Badge
        tone={
          stockStatus.key === "out-of-stock"
            ? "danger"
            : stockStatus.key === "low-stock"
              ? "warning"
              : "neutral"
        }
      >
        {product.stock} · {stockStatus.label}
      </Badge>
    ),
    status: isAdmin ? (
      <div className="flex items-center gap-2">
        <PublishToggle product={product} />
        <span className="ml-2 text-xs text-ink-soft dark:text-dark-ink-soft">
          {published ? "Published" : "Hidden"}
        </span>
      </div>
    ) : (
      <Badge tone="success">Published</Badge>
    ),
  };

  return (
    <tr
      onClick={() => onClick(product.id)}
      className="cursor-pointer border-b border-border dark:border-dark-border last:border-0 hover:bg-surface-inset dark:hover:bg-dark-surface-inset"
    >
      {columns.map((col) => (
        <td key={col.key} className="px-4 py-3">
          {cellRenderers[col.key]}
        </td>
      ))}
    </tr>
  );
});

export function ProductTable({ products, columns, isAdmin, isLoading }) {
  const navigate = useNavigate();
  const visibleColumns = columns.filter((c) => c.visible);

  // useCallback so the same function reference is passed to every row -
  // required for React.memo on ProductRow to actually prevent re-renders.
  const handleRowClick = useCallback(
    (id) => navigate(`/products/${id}`),
    [navigate],
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-border dark:border-dark-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border dark:border-dark-border bg-surface-inset dark:bg-dark-surface-inset text-left text-xs font-medium uppercase tracking-wide text-ink-soft dark:text-dark-ink-soft">
            {visibleColumns.map((col) => (
              <th key={col.key} scope="col" className="px-4 py-3">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <SkeletonTableRow key={i} columns={visibleColumns.length} />
              ))
            : products.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  columns={visibleColumns}
                  isAdmin={isAdmin}
                  onClick={handleRowClick}
                />
              ))}
        </tbody>
      </table>
    </div>
  );
}
