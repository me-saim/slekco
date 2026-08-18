import { isDatabaseConfigured } from "@/lib/db";
import { getProducts } from "@/lib/queries";
import { site } from "@/lib/site";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: new Date() },
    { url: `${site.url}/products`, lastModified: new Date() },
    { url: `${site.url}/contact`, lastModified: new Date() },
  ];

  if (!isDatabaseConfigured()) return staticRoutes;

  try {
    const { products } = await getProducts();
    return [
      ...staticRoutes,
      ...products.map((product) => ({
        url: `${site.url}/products/${product.slug}`,
        lastModified: product.createdAt,
      })),
    ];
  } catch {
    return staticRoutes;
  }
}
