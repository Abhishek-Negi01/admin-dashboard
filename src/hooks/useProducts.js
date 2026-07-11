import { useEffect, useMemo, useState } from "react";
import { fetchProducts } from "@/services/productService";
import { useProductStatus } from "@/hooks/useProductStatus";
import { getStockStatus } from "@/utils/formatters";

/**
 * DummyJSON only supports `search` and `category` as real server-side
 * filters (plus sortBy/order on the base list). Rating, stock status,
 * published status, and price range have no query-param equivalent, so
 * this hook fetches the full matching set for search+category, then
 * applies every remaining filter, then sorts, then paginates - all
 * client-side. Pagination still *behaves* like server-side pagination
 * (fixed page size, page tracked in the URL) even though the slicing
 * happens here.
 *
 * @param {Object} filters - { search, category, rating, stock, published, minPrice, maxPrice, sortBy, order, page, pageSize }
 * @param {boolean} isAdmin - whether hidden products are allowed to appear at all
 */
export function useProducts(filters, isAdmin) {
  const { isPublished } = useProductStatus();
  const [rawProducts, setRawProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    search = "",
    category = "",
    rating = "",
    stock = "",
    published = "",
    minPrice = "",
    maxPrice = "",
    sortBy = "",
    order = "asc",
    page = "1",
    pageSize = 12,
  } = filters;

  // Refetch only when the server-relevant filters change.
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchProducts({ search, category, limit: 0 })
      .then((data) => {
        if (!cancelled) setRawProducts(data.products);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load products.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [search, category]);

  const filtered = useMemo(() => {
    let result = rawProducts;

    // Non-admins must never see hidden products, regardless of any
    // "published" filter they try to set via the URL.
    result = result.filter((p) => (isAdmin ? true : isPublished(p)));

    // Applying this after the admin/non-admin filter above means a
    // non-admin selecting "hidden" simply gets zero results, rather
    // than ever seeing a hidden product - RBAC stays enforced either way.
    if (published) {
      result = result.filter((p) =>
        published === "published" ? isPublished(p) : !isPublished(p),
      );
    }

    if (rating) {
      const minRating = Number(rating);
      result = result.filter((p) => p.rating >= minRating);
    }

    if (stock) {
      result = result.filter((p) => getStockStatus(p.stock).key === stock);
    }

    if (minPrice) {
      result = result.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter((p) => p.price <= Number(maxPrice));
    }

    if (sortBy) {
      result = [...result].sort((a, b) => {
        const dir = order === "desc" ? -1 : 1;
        if (typeof a[sortBy] === "string") {
          return a[sortBy].localeCompare(b[sortBy]) * dir;
        }
        return (a[sortBy] - b[sortBy]) * dir;
      });
    }

    return result;
  }, [
    rawProducts,
    isAdmin,
    isPublished,
    published,
    rating,
    stock,
    minPrice,
    maxPrice,
    sortBy,
    order,
  ]);

  const total = filtered.length;
  const currentPage = Math.max(1, Number(page) || 1);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  return {
    products: paginated,
    total,
    totalPages,
    currentPage: safePage,
    loading,
    error,
  };
}
