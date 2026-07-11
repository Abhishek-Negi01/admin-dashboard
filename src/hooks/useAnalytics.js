import { useEffect, useMemo, useState } from "react";
import { fetchAllProductsUnpaged } from "@/services/productService";
import { useProductStatus } from "@/hooks/useProductStatus";

export function useAnalytics() {
  const { isPublished } = useProductStatus();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchAllProductsUnpaged()
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch((err) => {
        if (!cancelled)
          setError(err.message || "Failed to load analytics data.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    if (products.length === 0) {
      return {
        totalProducts: 0,
        publishedCount: 0,
        hiddenCount: 0,
        avgRating: 0,
        avgPrice: 0,
        totalInventoryValue: 0,
        outOfStockCount: 0,
        categoryDistribution: [],
        avgPriceByCategory: [],
        avgRatingByCategory: [],
        topRatedProducts: [],
      };
    }

    const publishedCount = products.filter((p) => isPublished(p)).length;
    const hiddenCount = products.length - publishedCount;
    const avgRating =
      products.reduce((sum, p) => sum + p.rating, 0) / products.length;
    const avgPrice =
      products.reduce((sum, p) => sum + p.price, 0) / products.length;
    const totalInventoryValue = products.reduce(
      (sum, p) => sum + p.price * p.stock,
      0,
    );
    const outOfStockCount = products.filter((p) => p.stock === 0).length;

    const byCategory = {};
    for (const p of products) {
      if (!byCategory[p.category]) byCategory[p.category] = [];
      byCategory[p.category].push(p);
    }

    const categoryDistribution = Object.entries(byCategory)
      .map(([label, items]) => ({ label, value: items.length }))
      .sort((a, b) => b.value - a.value);

    const avgPriceByCategory = Object.entries(byCategory)
      .map(([label, items]) => ({
        label,
        value: items.reduce((sum, p) => sum + p.price, 0) / items.length,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);

    const avgRatingByCategory = Object.entries(byCategory)
      .map(([label, items]) => ({
        label,
        value: items.reduce((sum, p) => sum + p.rating, 0) / items.length,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);

    const topRatedProducts = [...products]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);

    return {
      totalProducts: products.length,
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
    };
  }, [products, isPublished]);

  return { ...stats, loading, error };
}
