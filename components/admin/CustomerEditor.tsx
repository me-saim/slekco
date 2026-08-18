"use client";

import { StatusPill } from "@/components/admin/StatusPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import { formatDate, formatPrice } from "@/lib/format";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
  notes: string;
  tags: string[];
  orders: {
    id: string;
    total: number;
    status: string;
    createdAt: string;
  }[];
  leads: {
    id: string;
    subject: string;
    status: string;
    createdAt: string;
  }[];
};

export function CustomerEditor({ customer }: { customer: Customer }) {
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      await adminFetch(`/api/admin/customers/${customer.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          city: form.get("city"),
          notes: form.get("notes"),
          tags: String(form.get("tags") ?? "")
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
        }),
      });
      toast.success("Customer updated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <h1 className="mt-3 font-display text-4xl">{customer.name}</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-3 rounded-3xl border border-border bg-surface p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input name="name" required defaultValue={customer.name} className="rounded-xl" />
          <Input name="email" type="email" required defaultValue={customer.email} className="rounded-xl" />
          <Input name="phone" defaultValue={customer.phone ?? ""} placeholder="Phone" className="rounded-xl" />
          <Input name="city" defaultValue={customer.city ?? ""} placeholder="City" className="rounded-xl" />
        </div>
        <Input
          name="tags"
          defaultValue={customer.tags.join(", ")}
          placeholder="Tags, comma separated"
          className="rounded-xl"
        />
        <textarea
          name="notes"
          rows={4}
          defaultValue={customer.notes}
          placeholder="CRM notes"
          className="w-full rounded-2xl border border-border px-4 py-3 text-sm"
        />
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save customer"}
        </Button>
      </form>

      <h2 className="mt-10 font-display text-2xl">Orders</h2>
      <ul className="mt-3 divide-y divide-border rounded-3xl border border-border bg-surface">
        {customer.orders.length === 0 ? (
          <li className="px-5 py-6 text-sm text-muted">No orders.</li>
        ) : (
          customer.orders.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
              <Link href={`/admin/orders/${order.id}`} className="font-medium hover:text-primary">
                {formatDate(order.createdAt)}
              </Link>
              <div className="flex items-center gap-3">
                <span>{formatPrice(order.total)}</span>
                <StatusPill value={order.status} />
              </div>
            </li>
          ))
        )}
      </ul>

      <h2 className="mt-10 font-display text-2xl">Related leads</h2>
      <ul className="mt-3 divide-y divide-border rounded-3xl border border-border bg-surface">
        {customer.leads.length === 0 ? (
          <li className="px-5 py-6 text-sm text-muted">No matching contact-form leads.</li>
        ) : (
          customer.leads.map((lead) => (
            <li key={lead.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
              <span>{lead.subject}</span>
              <StatusPill value={lead.status} />
            </li>
          ))
        )}
      </ul>
    </>
  );
}
