import { useEffect, useState } from "react";
import { fetchCategories } from "@/services/productService";
import { Select } from "@/components/common/Select";
import { Input } from "@/components/common/Input";
import { Button } from "@/components/common/Button";
import {
  SORT_FIELDS,
  SORT_ORDERS,
  RATING_OPTIONS,
  STOCK_OPTIONS,
  PUBLISHED_OPTIONS,
} from "@/utils/constants";
import { formatCategoryLabel } from "@/utils/formatters";

export function ProductFilters({ filters, onChange, onReset, isAdmin }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const hasActiveFilters =
    filters.category ||
    filters.rating ||
    filters.stock ||
    filters.published ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.sortBy;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <Select
        label="Category"
        value={filters.category}
        onChange={(e) => onChange({ category: e.target.value, page: "1" })}
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {formatCategoryLabel(c.slug)}
          </option>
        ))}
      </Select>

      <Select
        label="Min rating"
        value={filters.rating}
        onChange={(e) => onChange({ rating: e.target.value, page: "1" })}
      >
        <option value="">Any rating</option>
        {RATING_OPTIONS.map((r) => (
          <option key={r} value={r}>
            {r}+ stars
          </option>
        ))}
      </Select>

      <Select
        label="Stock"
        value={filters.stock}
        onChange={(e) => onChange({ stock: e.target.value, page: "1" })}
      >
        <option value="">Any stock</option>
        {STOCK_OPTIONS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </Select>

      {isAdmin && (
        <Select
          label="Status"
          value={filters.published}
          onChange={(e) => onChange({ published: e.target.value, page: "1" })}
        >
          <option value="">All statuses</option>
          {PUBLISHED_OPTIONS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </Select>
      )}

      <Input
        label="Min price"
        type="number"
        min="0"
        value={filters.minPrice}
        onChange={(e) => onChange({ minPrice: e.target.value, page: "1" })}
        placeholder="0"
      />

      <Input
        label="Max price"
        type="number"
        min="0"
        value={filters.maxPrice}
        onChange={(e) => onChange({ maxPrice: e.target.value, page: "1" })}
        placeholder="1000"
      />

      <Select
        label="Sort by"
        value={filters.sortBy}
        onChange={(e) => onChange({ sortBy: e.target.value, page: "1" })}
      >
        <option value="">Default</option>
        {SORT_FIELDS.map((f) => (
          <option key={f.value} value={f.value}>
            {f.label}
          </option>
        ))}
      </Select>

      <Select
        label="Order"
        value={filters.order}
        onChange={(e) => onChange({ order: e.target.value, page: "1" })}
        disabled={!filters.sortBy}
      >
        {SORT_ORDERS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Select>

      {hasActiveFilters && (
        <div className="flex items-end">
          <Button variant="ghost" size="sm" onClick={onReset}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
