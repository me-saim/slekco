import { ProductForm } from "@/components/admin/ProductForm";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const [categories, brands] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div>
      <Link href="/admin/products" className="text-sm text-muted hover:text-primary">
        ← Products
      </Link>
      <h1 className="mt-3 mb-6 font-display text-4xl">New product</h1>
      <ProductForm categories={categories} brands={brands} />
    </div>
  );
}
