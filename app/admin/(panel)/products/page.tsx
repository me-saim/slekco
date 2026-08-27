"use client";

import { CsvUpload } from "@/components/admin/CsvUpload";
import { ResourceTable } from "@/components/admin/ResourceTable";
import { buttonClassName } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ExternalLink, Pencil } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  image: string;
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
              <div className="flex items-center gap-3">
                <SafeImage
                  src={row.image}
                  alt=""
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <Link
                    href={`/admin/products/${row.id}`}
                    className="font-medium hover:text-primary"
                  >
                    {row.name}
                  </Link>
                  <p className="text-xs text-muted">{row.slug}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    {row.featured ? (
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                        Featured
                      </span>
                    ) : null}
                    <Link
                      href={`/admin/products/${row.id}`}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              </div>
            ),
          },
          { header: "Brand", render: (row) => row.brand.name },
          { header: "Category", render: (row) => row.category.name },
          { header: "Price", render: (row) => formatPrice(row.price) },
          {
            header: "Stock",
            render: (row) => (
              <span className={cn(row.stock <= 5 && "font-medium text-accent")}>
                {row.stock}
                {row.stock <= 5 ? " · low" : ""}
              </span>
            ),
          },
        ]}
        rowActions={(row) => (
          <div className="flex justify-end gap-2">
            <Link
              href={`/admin/products/${row.id}`}
              className={buttonClassName({ variant: "outline", size: "sm" })}
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Link>
            <Link
              href={`/products/${row.slug}`}
              target="_blank"
              rel="noreferrer"
              className={buttonClassName({ variant: "ghost", size: "sm" })}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View
            </Link>
          </div>
        )}
      />
    </div>
  );
}
