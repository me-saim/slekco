"use client";

import { ResourceTable } from "@/components/admin/ResourceTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  image: string;
  _count: { products: number };
};

export default function AdminCategoriesPage() {
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await adminFetch("/api/admin/categories", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          slug: form.get("slug"),
          image: form.get("image"),
        }),
      });
      toast.success("Category created");
      event.currentTarget.reset();
      setOpen(false);
      setTick((n) => n + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed");
    }
  }

  return (
    <div>
      <h1 className="font-display text-4xl">Categories</h1>
      <p className="mt-2 mb-6 text-sm text-muted">
        Used by the storefront and product filters. Delete is blocked while products remain.
      </p>
      {open ? (
        <form
          onSubmit={onSubmit}
          className="mb-6 grid gap-3 rounded-3xl border border-border bg-surface p-5 sm:grid-cols-3"
        >
          <Input name="name" required placeholder="Name" className="rounded-xl" />
          <Input name="slug" placeholder="slug (optional)" className="rounded-xl" />
          <Input name="image" type="url" required placeholder="Image URL" className="rounded-xl sm:col-span-3" />
          <div className="flex gap-2 sm:col-span-3">
            <Button type="submit">Create</Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}
      <ResourceTable<CategoryRow>
        key={tick}
        endpoint="/api/admin/categories"
        bulkDeleteEndpoint="/api/admin/categories/bulk-delete"
        createLabel="New category"
        onCreate={() => setOpen(true)}
        columns={[
          { header: "Name", render: (row) => row.name },
          { header: "Slug", render: (row) => row.slug },
          { header: "Products", render: (row) => row._count.products },
        ]}
      />
    </div>
  );
}
