import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(31,77,58,0.12),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(196,92,38,0.08),transparent_40%)]" />
      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            The Slekco marketplace
          </p>
          <h1 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
            Independent brands. Considered objects. Electronics, fashion, home,
            and beauty — edited into one place, without the noise of a big-box store.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className={buttonClassName({ size: "lg" })}>
              Shop now
            </Link>
            <Link
              href="/products?sort=popular"
              className={buttonClassName({ variant: "outline", size: "lg" })}
            >
              Browse products
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="overflow-hidden rounded-3xl bg-surface shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
              alt="Wireless headphones"
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl bg-surface shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
              alt="Leather jacket"
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
