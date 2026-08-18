"use client";

import { buttonClassName } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import Link from "next/link";

export function CartSummary({
  subtotal,
  itemCount,
}: {
  subtotal: number;
  itemCount: number;
}) {
  const delivery = subtotal >= site.freeShippingFrom || subtotal === 0 ? 0 : 99;
  const total = subtotal + delivery;

  return (
    <aside className="h-fit rounded-3xl border border-border bg-surface p-6">
      <h2 className="font-display text-2xl">Order summary</h2>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal ({itemCount})</dt>
          <dd className="font-medium">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd className="font-medium">{delivery === 0 ? "Free" : formatPrice(delivery)}</dd>
        </div>
        <div className="flex justify-between border-t border-border pt-3 text-base">
          <dt>Total</dt>
          <dd className="font-semibold">{formatPrice(total)}</dd>
        </div>
      </dl>
      <Link
        href="/checkout"
        className={buttonClassName({
          size: "lg",
          className: `mt-6 w-full ${itemCount === 0 ? "pointer-events-none opacity-50" : ""}`,
        })}
      >
        Proceed to checkout
      </Link>
      <p className="mt-3 text-center text-xs text-muted">
        Payment is not collected in this assessment build. Checkout creates a
        pending order in the database.
      </p>
    </aside>
  );
}
