import { useEffect, useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { fetchProductById } from "@/services/productService";
import { useAuth } from "@/hooks/useAuth";
import { useProductStatus } from "@/hooks/useProductStatus";
import { isAdmin as checkIsAdmin } from "@/utils/permissions";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { PublishToggle } from "@/components/products/PublishToggle";
import { SkeletonBlock, SkeletonLine } from "@/components/common/Skeleton";
import { EmptyState } from "@/components/common/EmptyState";
import {
  formatCurrency,
  formatCategoryLabel,
  getStockStatus,
} from "@/utils/formatters";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { role } = useAuth();
  const isAdmin = checkIsAdmin(role);
  const { isPublished } = useProductStatus();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveImage(0);

    fetchProductById(id)
      .then((data) => {
        if (!cancelled) setProduct(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Product not found.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="grid gap-8 md:grid-cols-2">
        <SkeletonBlock className="h-96 w-full rounded-xl" />
        <div className="space-y-3">
          <SkeletonLine className="w-1/3" />
          <SkeletonLine className="w-2/3 h-6" />
          <SkeletonLine className="w-1/4 h-8" />
          <SkeletonLine className="w-full" />
          <SkeletonLine className="w-full" />
          <SkeletonLine className="w-3/4" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <EmptyState
        title="Product not found"
        description={
          error || "This product doesn't exist or may have been removed."
        }
        action={
          <Button onClick={() => navigate("/products")}>
            Back to Products
          </Button>
        }
      />
    );
  }

  // A non-admin who guesses a hidden product's URL directly gets bounced
  // back to the listing - the "Users must never see hidden products"
  // requirement applies to direct navigation too, not just the list view.
  if (!isAdmin && !isPublished(product)) {
    return <Navigate to="/products" replace />;
  }

  const images = product.images?.length ? product.images : [product.thumbnail];
  const stockStatus = getStockStatus(product.stock);
  const hasDiscount = product.discountPercentage > 0;

  return (
    <div className="space-y-8">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        ← Back
      </Button>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Gallery / carousel */}
        <div>
          <div className="aspect-square w-full overflow-hidden rounded-xl border border-border dark:border-dark-border bg-surface-inset dark:bg-dark-surface-inset">
            <img
              src={images[activeImage]}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={img + i}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-current={i === activeImage}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${i === activeImage ? "border-primary" : "border-transparent"}`}
                >
                  <img
                    src={img}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Core info */}
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-primary">
                {formatCategoryLabel(product.category)}
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-ink dark:text-dark-ink">
                {product.title}
              </h1>
              <p className="mt-1 text-sm text-ink-soft dark:text-dark-ink-soft">
                {product.brand}
              </p>
            </div>
            {isAdmin && (
              <div className="flex flex-col items-end gap-1.5">
                <PublishToggle product={product} />
                <span className="text-xs text-ink-soft">
                  {isPublished(product) ? "Published" : "Hidden"}
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-ink dark:text-dark-ink">
              {formatCurrency(product.price)}
            </span>
            {hasDiscount && (
              <Badge tone="success">
                {product.discountPercentage.toFixed(0)}% off
              </Badge>
            )}
          </div>

          <div className="mt-3 flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-sm text-ink-soft dark:text-dark-ink-soft">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 text-warning"
              >
                <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6L10 1.5z" />
              </svg>
              {product.rating} rating
            </span>
            <Badge
              tone={
                stockStatus.key === "out-of-stock"
                  ? "danger"
                  : stockStatus.key === "low-stock"
                    ? "warning"
                    : "success"
              }
            >
              {product.stock} in stock · {stockStatus.label}
            </Badge>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-soft dark:text-dark-ink-soft">
            {product.description}
          </p>

          {product.tags?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {product.tags.map((tag) => (
                <Badge key={tag} tone="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <dt className="text-ink-soft dark:text-dark-ink-soft">SKU</dt>
            <dd className="text-ink dark:text-dark-ink">
              {product.sku || "—"}
            </dd>
            <dt className="text-ink-soft dark:text-dark-ink-soft">Weight</dt>
            <dd className="text-ink dark:text-dark-ink">
              {product.weight ? `${product.weight} oz` : "—"}
            </dd>
            <dt className="text-ink-soft dark:text-dark-ink-soft">
              Dimensions
            </dt>
            <dd className="text-ink dark:text-dark-ink">
              {product.dimensions
                ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
                : "—"}
            </dd>
            <dt className="text-ink-soft dark:text-dark-ink-soft">Warranty</dt>
            <dd className="text-ink dark:text-dark-ink">
              {product.warrantyInformation || "—"}
            </dd>
            <dt className="text-ink-soft dark:text-dark-ink-soft">Shipping</dt>
            <dd className="text-ink dark:text-dark-ink">
              {product.shippingInformation || "—"}
            </dd>
            <dt className="text-ink-soft dark:text-dark-ink-soft">
              Return policy
            </dt>
            <dd className="text-ink dark:text-dark-ink">
              {product.returnPolicy || "—"}
            </dd>
          </dl>
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-ink dark:text-dark-ink">
            Reviews ({product.reviews.length})
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {product.reviews.map((review, i) => (
              <div
                key={i}
                className="rounded-xl border border-border dark:border-dark-border p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-ink dark:text-dark-ink">
                    {review.reviewerName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-ink-soft dark:text-dark-ink-soft">
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-3 w-3 text-warning"
                    >
                      <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6L10 1.5z" />
                    </svg>
                    {review.rating}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-ink-soft dark:text-dark-ink-soft">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
