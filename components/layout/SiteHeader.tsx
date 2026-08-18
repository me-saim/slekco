import { getBrands, getCategories } from "@/lib/queries";
import { isDatabaseConfigured } from "@/lib/db";
import { nav } from "@/lib/site";
import { Header } from "./Header";

export async function SiteHeader() {
  let categories: { name: string; slug: string }[] = nav.categories.map((c) => ({
    name: c.name,
    slug: c.slug,
  }));
  let brands: { name: string; slug: string }[] = [];

  if (isDatabaseConfigured()) {
    try {
      const [dbCategories, dbBrands] = await Promise.all([
        getCategories(),
        getBrands(),
      ]);
      if (dbCategories.length) {
        categories = dbCategories.map((c) => ({ name: c.name, slug: c.slug }));
      }
      brands = dbBrands.map((b) => ({ name: b.name, slug: b.slug }));
    } catch {
      // Header still renders if the database is unreachable during local setup.
    }
  }

  return <Header categories={categories} brands={brands} />;
}
