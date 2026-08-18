import { AddToCartActions } from "@/components/products/AddToCartActions";
import { ProductGallery } from "@/components/products/ProductGallery";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { DatabaseSetup } from "@/components/layout/DatabaseSetup";
import { isDatabaseConfigured } from "@/lib/db";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, getRelatedProducts } from "@/lib/queries";
import { site } from "@/lib/site";
import { discountPercent } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isDatabaseConfigured()) return { title: "Connect database" };
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} · ${site.name}`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isDatabaseConfigured()) {
    return <DatabaseSetup />;
  }
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const off = discountPercent(product.price, product.originalPrice);
  const specs = (product.specifications ?? {}) as Record<string, string>;

  return (
    <Container className="py-10 lg:py-14">
      <nav className="mb-8 text-sm text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/products" className="hover:text-primary">
          Products
        </Link>
        <span className="px-2">/</span>
        <Link
          href={`/products?category=${product.category.slug}`}
          className="hover:text-primary"
        >
          {product.category.name}
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery name={product.name} images={product.images.length ? product.images : [product.image]} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {product.brand.name}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">{product.name}</h1>
          <div className="mt-4">
            <StarRating rating={product.rating} count={product.reviewCount} size="md" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="text-3xl font-semibold">{formatPrice(product.price)}</p>
            {off > 0 ? (
              <>
                <p className="text-lg text-muted line-through">
                  {formatPrice(product.originalPrice)}
                </p>
                <Badge tone="sale">{off}% off</Badge>
              </>
            ) : null}
          </div>
          <p className="mt-3 text-sm text-muted">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
          <div className="mt-8">
            <AddToCartActions product={product} />
          </div>
          <div className="mt-10 space-y-8 border-t border-border pt-8">
            <section>
              <h2 className="font-display text-2xl">Description</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{product.description}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl">Features</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted">
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-display text-2xl">Specifications</h2>
              <dl className="mt-3 divide-y divide-border rounded-2xl border border-border">
                {Object.entries(specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4 px-4 py-3 text-sm">
                    <dt className="text-muted">{key}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>
      </div>
      <RelatedProducts products={related} />
    </Container>
  );
}
