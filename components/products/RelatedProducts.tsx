import { ProductCard } from "@/components/products/ProductCard";
import type { ProductWithRelations } from "@/lib/queries";

export function RelatedProducts({ products }: { products: ProductWithRelations[] }) {
  if (!products.length) return null;

  return (
    <section className="mt-20">
      <h2 className="font-display text-3xl">Related products</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
