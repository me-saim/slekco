import { Container } from "@/components/ui/container";
import type { getCategories } from "@/lib/queries";
import Link from "next/link";

type Category = Awaited<ReturnType<typeof getCategories>>[number];

export function CategorySection({ categories }: { categories: Category[] }) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Explore
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Popular categories</h2>
          </div>
          <Link href="/products" className="hidden text-sm text-muted hover:text-primary sm:block">
            Shop all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="group relative overflow-hidden rounded-3xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image}
                alt={category.name}
                className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="font-display text-xl text-white sm:text-2xl">{category.name}</p>
                <p className="mt-1 text-xs text-white/80">
                  {category._count.products} products
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
