"use client";

import { StatusPill } from "@/components/admin/StatusPill";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/lib/admin/client";
import { formatDate, formatPrice } from "@/lib/format";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

type Order = {
  id: string;
  name: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  notes: string;
  status: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  total: number;
  createdAt: string;
  customer: { id: string; name: string } | null;
  items: {
    id: string;
    quantity: number;
    price: number;
    product: { name: string; slug: string };
  }[];
};

const statuses: Order["status"][] = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export function OrderEditor({ order: initial }: { order: Order }) {
  const [order, setOrder] = useState(initial);
  const [notes, setNotes] = useState(initial.notes);
  const [pending, setPending] = useState(false);

  async function save(status?: Order["status"]) {
    setPending(true);
    try {
      const updated = await adminFetch<Order>(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status, notes }),
      });
      setOrder(updated);
      toast.success("Order updated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Update failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl">{order.name}</h1>
          <p className="mt-1 text-sm text-muted">{order.email}</p>
        </div>
        <StatusPill value={order.status} />
      </div>
      <p className="mt-4 text-sm text-muted">
        {order.address}, {order.city} {order.pincode}
        {order.customer ? (
          <>
            {" · "}
            <Link href={`/admin/customers/${order.customer.id}`} className="text-primary">
              Customer record
            </Link>
          </>
        ) : null}
      </p>
      <p className="mt-1 text-xs text-muted">{formatDate(order.createdAt)}</p>

      <ul className="mt-8 divide-y divide-border rounded-3xl border border-border bg-surface">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 px-5 py-4 text-sm">
            <span>
              {item.product.name} × {item.quantity}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
        <li className="flex justify-between px-5 py-4 font-semibold">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </li>
      </ul>

      <label className="mt-6 block text-sm">
        <span className="mb-1.5 block font-medium">Internal notes</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          className="w-full rounded-2xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </label>
      <div className="mt-4 flex flex-wrap gap-2">
        {statuses.map((status) => (
          <Button
            key={status}
            variant={status === order.status ? "primary" : "outline"}
            size="sm"
            disabled={pending}
            onClick={() => save(status)}
          >
            {status.toLowerCase()}
          </Button>
        ))}
        <Button variant="secondary" size="sm" disabled={pending} onClick={() => save()}>
          Save notes
        </Button>
      </div>
    </>
  );
}
