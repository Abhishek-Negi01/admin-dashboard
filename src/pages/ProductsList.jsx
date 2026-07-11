import { useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useUrlState } from "@/hooks/useUrlState";
import { useProducts } from "@/hooks/useProducts";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { ProductSearch } from "@/components/products/ProductSearch";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductTable } from "@/components/products/ProductTable";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ColumnCustomizer } from "@/components/products/ColumnCustomizer";
import { Pagination } from "@/components/common/Pagination";
import { EmptyState } from "@/components/common/EmptyState";
import { isAdmin as checkIsAdmin, permissions } from "@/utils/permissions";
import {
  PRODUCTS_PER_PAGE,
  DEFAULT_TABLE_COLUMNS,
  VIEW_MODES,
  STORAGE_KEYS,
} from "@/utils/constants";

const DEFAULT_FILTERS = {
  search: "",
  category: "",
  rating: "",
  stock: "",
  published: "",
  minPrice: "",
  maxPrice: "",
  sortBy: "",
  order: "asc",
  page: "1",
  view: VIEW_MODES.TABLE,
};

export default function ProductsList() {
  const { role } = useAuth();
  const isAdmin = checkIsAdmin(role);
  const [filters, setFilters] = useUrlState(DEFAULT_FILTERS);
  const [columns, setColumns] = useLocalStorage(
    STORAGE_KEYS.COLUMN_PREFS,
    DEFAULT_TABLE_COLUMNS,
  );

  const { products, total, totalPages, currentPage, loading, error } =
    useProducts({ ...filters, pageSize: PRODUCTS_PER_PAGE }, isAdmin);

  const handleSearch = useCallback(
    (value) => setFilters({ search: value, page: "1" }),
    [setFilters],
  );

  const handleReset = useCallback(() => {
    setFilters({
      category: "",
      rating: "",
      stock: "",
      published: "",
      minPrice: "",
      maxPrice: "",
      sortBy: "",
      order: "asc",
      page: "1",
    });
  }, [setFilters]);

  const hasAnyFilter =
    filters.search ||
    filters.category ||
    filters.rating ||
    filters.stock ||
    filters.published ||
    filters.minPrice ||
    filters.maxPrice;

  return (
    <div className="space-y-5 z-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-ink dark:text-dark-ink">
          Products
        </h1>
        <p className="text-sm text-ink-soft dark:text-dark-ink-soft">
          {loading
            ? "Loading products…"
            : `${total} product${total === 1 ? "" : "s"} found`}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <ProductSearch
            initialValue={filters.search}
            onSearch={handleSearch}
          />
        </div>
        <div className="flex items-center gap-2">
          <div
            role="tablist"
            aria-label="View mode"
            className="flex rounded-lg border border-border p-1"
          >
            <button
              role="tab"
              aria-selected={filters.view === VIEW_MODES.TABLE}
              onClick={() => setFilters({ view: VIEW_MODES.TABLE })}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${filters.view === VIEW_MODES.TABLE ? "bg-primary text-white" : "text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset"}`}
            >
              Table
            </button>
            <button
              role="tab"
              aria-selected={filters.view === VIEW_MODES.CARD}
              onClick={() => setFilters({ view: VIEW_MODES.CARD })}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${filters.view === VIEW_MODES.CARD ? "bg-primary text-white" : "text-ink-soft dark:text-dark-ink-soft hover:bg-surface-inset dark:hover:bg-dark-surface-inset"}`}
            >
              Card
            </button>
          </div>
          {isAdmin &&
            filters.view === VIEW_MODES.TABLE &&
            permissions.canCustomizeColumns(role) && (
              <ColumnCustomizer columns={columns} onChange={setColumns} />
            )}
        </div>
      </div>

      <ProductFilters
        filters={filters}
        onChange={setFilters}
        onReset={handleReset}
        isAdmin={isAdmin}
      />

      {error && !loading && (
        <EmptyState title="Couldn't load products" description={error} />
      )}

      {!error && !loading && products.length === 0 && (
        <EmptyState
          title="No products match your filters"
          description={
            hasAnyFilter
              ? "Try adjusting or clearing your filters."
              : "No products are available right now."
          }
        />
      )}

      {!error && (loading || products.length > 0) && (
        <>
          {filters.view === VIEW_MODES.TABLE ? (
            <ProductTable
              products={products}
              columns={columns}
              isAdmin={isAdmin}
              isLoading={loading}
            />
          ) : (
            <ProductGrid
              products={products}
              isAdmin={isAdmin}
              isLoading={loading}
            />
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setFilters({ page: String(page) })}
          />
        </>
      )}
    </div>
  );
}
