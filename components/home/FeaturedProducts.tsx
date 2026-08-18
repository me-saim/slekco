import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/container";
import type { ProductWithRelations } from "@/lib/queries";
import Link from "next/link";

export function FeaturedProducts({ products }: { products: ProductWithRelations[] }) {
  return (
    <section className="py-8 lg:py-12">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              The edit
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Featured products</h2>
          </div>
          <Link href="/products?sort=popular" className="text-sm text-muted hover:text-primary">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
