"use client";

import { ResourceTable } from "@/components/admin/ResourceTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

type BrandRow = {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  _count: { products: number };
};

export default function AdminBrandsPage() {
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await adminFetch("/api/admin/brands", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          slug: form.get("slug"),
          tagline: form.get("tagline"),
        }),
      });
      toast.success("Brand created");
      event.currentTarget.reset();
      setOpen(false);
      setTick((n) => n + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed");
    }
  }

  return (
    <div>
      <h1 className="font-display text-4xl">Brands</h1>
      <p className="mt-2 mb-6 text-sm text-muted">
        Houses on the marketplace. Delete is blocked while products remain.
      </p>
      {open ? (
        <form
          onSubmit={onSubmit}
          className="mb-6 grid gap-3 rounded-3xl border border-border bg-surface p-5 sm:grid-cols-3"
        >
          <Input name="name" required placeholder="Name" className="rounded-xl" />
          <Input name="slug" placeholder="slug (optional)" className="rounded-xl" />
          <Input name="tagline" placeholder="Tagline" className="rounded-xl" />
          <div className="flex gap-2 sm:col-span-3">
            <Button type="submit">Create</Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}
      <ResourceTable<BrandRow>
        key={tick}
        endpoint="/api/admin/brands"
        bulkDeleteEndpoint="/api/admin/brands/bulk-delete"
        createLabel="New brand"
        onCreate={() => setOpen(true)}
        columns={[
          { header: "Name", render: (row) => row.name },
          { header: "Slug", render: (row) => row.slug },
          { header: "Tagline", render: (row) => row.tagline ?? "—" },
          { header: "Products", render: (row) => row._count.products },
        ]}
      />
    </div>
  );
}
