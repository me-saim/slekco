"use client";

import { ResourceTable } from "@/components/admin/ResourceTable";
import { StatusPill } from "@/components/admin/StatusPill";
import { formatDate, formatPrice } from "@/lib/format";
import Link from "next/link";
import { useState } from "react";

type OrderRow = {
  id: string;
  name: string;
  email: string;
  total: number;
  status: string;
  createdAt: string;
  _count: { items: number };
};

const statuses = ["", "PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function AdminOrdersPage() {
  const [status, setStatus] = useState("");

  return (
    <div>
      <h1 className="font-display text-4xl">Orders</h1>
      <p className="mt-2 mb-6 text-sm text-muted">
        Guest checkout writes here. Update fulfilment status from the order page.
      </p>
      <ResourceTable<OrderRow>
        key={status}
        endpoint="/api/admin/orders"
        extraQuery={{ status }}
        searchPlaceholder="Search name, email, or id"
        toolbar={
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-11 rounded-xl border border-border bg-surface px-3 text-sm"
          >
            {statuses.map((value) => (
              <option key={value || "all"} value={value}>
                {value ? value.toLowerCase() : "All statuses"}
              </option>
            ))}
          </select>
        }
        columns={[
          {
            header: "Order",
            render: (row) => (
              <Link href={`/admin/orders/${row.id}`} className="font-medium hover:text-primary">
                {row.name}
              </Link>
            ),
          },
          { header: "Email", render: (row) => row.email },
          { header: "Items", render: (row) => row._count.items },
          { header: "Total", render: (row) => formatPrice(row.total) },
          { header: "Status", render: (row) => <StatusPill value={row.status} /> },
          { header: "Placed", render: (row) => formatDate(row.createdAt) },
        ]}
      />
    </div>
  );
}
