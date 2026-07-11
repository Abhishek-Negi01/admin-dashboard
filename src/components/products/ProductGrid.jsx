import { ProductCard } from "@/components/products/ProductCard";
import { SkeletonCard } from "@/components/common/Skeleton";

export function ProductGrid({ products, isAdmin, isLoading }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {isLoading
        ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
        : products.map((product) => (
            <ProductCard key={product.id} product={product} isAdmin={isAdmin} />
          ))}
    </div>
  );
}
