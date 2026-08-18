import { ProductCard } from "@/components/products/ProductCard";
import type { ProductWithRelations } from "@/lib/queries";

export function ProductGrid({ products }: { products: ProductWithRelations[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-surface px-6 py-20 text-center">
        <h2 className="font-display text-3xl">No products found</h2>
        <p className="mt-3 text-sm text-muted">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
