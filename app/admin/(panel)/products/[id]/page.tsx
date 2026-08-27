import { ProductForm } from "@/components/admin/ProductForm";
import { buttonClassName } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories, brands] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!product) notFound();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/admin/products" className="text-sm text-muted hover:text-primary">
            ← Products
          </Link>
          <h1 className="mt-3 font-display text-4xl">Edit product</h1>
        </div>
        <Link
          href={`/products/${product.slug}`}
          target="_blank"
          rel="noreferrer"
          className={buttonClassName({ variant: "outline", size: "sm" })}
        >
          View on storefront
        </Link>
      </div>
      <ProductForm
        categories={categories}
        brands={brands}
        product={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          description: product.description,
          features: product.features,
          specifications: (product.specifications ?? {}) as Record<string, string>,
          price: product.price,
          originalPrice: product.originalPrice,
          stock: product.stock,
          image: product.image,
          images: product.images,
          featured: product.featured,
          categoryId: product.categoryId,
          brandId: product.brandId,
        }}
      />
    </div>
  );
}
