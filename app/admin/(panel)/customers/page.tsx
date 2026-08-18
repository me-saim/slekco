"use client";

import { ResourceTable } from "@/components/admin/ResourceTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import { formatDate } from "@/lib/format";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

type CustomerRow = {
  id: string;
  name: string;
  email: string;
  city: string | null;
  tags: string[];
  updatedAt: string;
  _count: { orders: number };
};

export default function AdminCustomersPage() {
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await adminFetch("/api/admin/customers", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          city: form.get("city"),
        }),
      });
      toast.success("Customer created");
      event.currentTarget.reset();
      setOpen(false);
      setTick((n) => n + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed");
    }
  }

  return (
    <div>
      <h1 className="font-display text-4xl">Customers</h1>
      <p className="mt-2 mb-6 text-sm text-muted">
        Checkout upserts a customer by email. Manual records live here too.
      </p>
      {open ? (
        <form
          onSubmit={onSubmit}
          className="mb-6 grid gap-3 rounded-3xl border border-border bg-surface p-5 sm:grid-cols-2"
        >
          <Input name="name" required placeholder="Name" className="rounded-xl" />
          <Input name="email" type="email" required placeholder="Email" className="rounded-xl" />
          <Input name="phone" placeholder="Phone" className="rounded-xl" />
          <Input name="city" placeholder="City" className="rounded-xl" />
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit">Create</Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}
      <ResourceTable<CustomerRow>
        key={tick}
        endpoint="/api/admin/customers"
        bulkDeleteEndpoint="/api/admin/customers/bulk-delete"
        searchPlaceholder="Search customers"
        createLabel="New customer"
        onCreate={() => setOpen(true)}
        columns={[
          {
            header: "Customer",
            render: (row) => (
              <div>
                <Link href={`/admin/customers/${row.id}`} className="font-medium hover:text-primary">
                  {row.name}
                </Link>
                <p className="text-xs text-muted">{row.email}</p>
              </div>
            ),
          },
          { header: "City", render: (row) => row.city ?? "—" },
          { header: "Orders", render: (row) => row._count.orders },
          { header: "Tags", render: (row) => row.tags.join(", ") || "—" },
          { header: "Updated", render: (row) => formatDate(row.updatedAt) },
        ]}
      />
    </div>
  );
}
