"use client";

import { CsvUpload } from "@/components/admin/CsvUpload";
import { ResourceTable } from "@/components/admin/ResourceTable";
import { formatPrice } from "@/lib/format";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  featured: boolean;
  category: { name: string };
  brand: { name: string };
};

export default function AdminProductsPage() {
  const router = useRouter();
  const [tick, setTick] = useState(0);

  return (
    <div>
      <h1 className="font-display text-4xl">Products</h1>
      <p className="mt-2 mb-6 text-sm text-muted">
        Create, edit, bulk upload, and bulk delete catalogue items.
      </p>
      <ResourceTable<ProductRow>
        key={tick}
        endpoint="/api/admin/products"
        bulkDeleteEndpoint="/api/admin/products/bulk-delete"
        searchPlaceholder="Search products"
        createLabel="New product"
        onCreate={() => router.push("/admin/products/new")}
        toolbar={<CsvUpload onDone={() => setTick((n) => n + 1)} />}
        columns={[
          {
            header: "Product",
            render: (row) => (
              <div>
                <Link href={`/admin/products/${row.id}`} className="font-medium hover:text-primary">
                  {row.name}
                </Link>
                <p className="text-xs text-muted">{row.slug}</p>
              </div>
            ),
          },
          { header: "Brand", render: (row) => row.brand.name },
          { header: "Category", render: (row) => row.category.name },
          { header: "Price", render: (row) => formatPrice(row.price) },
          {
            header: "Stock",
            render: (row) => (
              <span className={row.stock <= 5 ? "text-accent" : ""}>{row.stock}</span>
            ),
          },
        ]}
      />
    </div>
  );
}
