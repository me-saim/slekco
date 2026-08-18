import { Container } from "@/components/ui/container";
import type { getBrands } from "@/lib/queries";
import Link from "next/link";

type Brand = Awaited<ReturnType<typeof getBrands>>[number];

export function FeaturedBrands({ brands }: { brands: Brand[] }) {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Houses we carry
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">Featured brands</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/products?brand=${brand.slug}`}
              className="rounded-3xl border border-border bg-surface px-5 py-6 text-center transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="font-display text-2xl">{brand.name}</p>
              <p className="mt-2 text-xs leading-5 text-muted">{brand.tagline}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
