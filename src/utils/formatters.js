export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value ?? 0);
}

export function formatCompactNumber(value) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value ?? 0);
}

export function formatPercent(value, digits = 0) {
  return `${Number(value ?? 0).toFixed(digits)}%`;
}

export function getStockStatus(stock) {
  if (stock === 0) return { key: "out-of-stock", label: "Out of Stock" };
  if (stock < 10) return { key: "low-stock", label: "Low Stock" };
  return { key: "in-stock", label: "In Stock" };
}

// Deterministic pseudo-random "published" flag derived from a
// product's own id, used only as the initial seed value before the
// admin's local overrides (from localStorage) are applied. This keeps
// the starting dataset looking realistic instead of "all published".
export function seedPublishedStatus(productId) {
  return productId % 4 !== 0;
}

export function truncateText(text, maxLength = 80) {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

export function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// "smartphones" -> "Smartphones", "mens-shirts" -> "Men's Shirts" (best effort)
export function formatCategoryLabel(slug) {
  if (!slug) return "";
  return slug
    .split("-")
    .map((word) => capitalize(word))
    .join(" ");
}
