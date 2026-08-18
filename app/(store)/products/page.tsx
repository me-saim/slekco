import { MobileFilters } from "@/components/products/MobileFilters";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductSearch } from "@/components/products/ProductSearch";
import { SortSelect } from "@/components/products/SortSelect";
import { Container } from "@/components/ui/container";
import { DatabaseSetup } from "@/components/layout/DatabaseSetup";
import { isDatabaseConfigured } from "@/lib/db";
import { getBrands, getCategories, getProducts } from "@/lib/queries";
import { getParam } from "@/lib/utils";
import type { ProductFilters as Filters, ProductSort } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the Slekco marketplace — search, filter, and sort curated products.",
};

const sorts: ProductSort[] = ["popular", "price_asc", "price_desc", "newest"];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  if (!isDatabaseConfigured()) {
    return <DatabaseSetup />;
  }

  const sortParam = getParam(params.sort);
  const filters: Filters = {
    category: getParam(params.category),
    brand: getParam(params.brand),
    search: getParam(params.search),
    sort: sorts.includes(sortParam as ProductSort)
      ? (sortParam as ProductSort)
      : "popular",
    minPrice: getParam(params.minPrice)
      ? Number(getParam(params.minPrice))
      : undefined,
    maxPrice: getParam(params.maxPrice)
      ? Number(getParam(params.maxPrice))
      : undefined,
  };

  const [{ products, total }, categories, brands] = await Promise.all([
    getProducts(filters),
    getCategories(),
    getBrands(),
  ]);

  const categoryFacets = categories.map((c) => ({
    name: c.name,
    slug: c.slug,
    count: c._count.products,
  }));
  const brandFacets = brands.map((b) => ({
    name: b.name,
    slug: b.slug,
    count: b._count.products,
  }));

  return (
    <Container className="py-10 lg:py-14">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Marketplace
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">All products</h1>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <ProductSearch defaultValue={filters.search ?? ""} />
        </div>
        <div className="flex items-center gap-2">
          <MobileFilters
            categories={categoryFacets}
            brands={brandFacets}
            current={filters}
          />
          <SortSelect value={filters.sort} />
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <ProductFilters
            categories={categoryFacets}
            brands={brandFacets}
            current={filters}
          />
        </aside>
        <div>
          <p className="mb-5 text-sm text-muted">
            Showing {products.length} of {total} products
          </p>
          <ProductGrid products={products} />
        </div>
      </div>
    </Container>
  );
}
