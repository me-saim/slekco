"use client";

import { QuantitySelector } from "@/components/ui/quantity-selector";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import type { CartItem as CartItemType } from "@/types";
import Link from "next/link";

export function CartItem({ item }: { item: CartItemType }) {
  const increaseQuantity = useCartStore((s) => s.increaseQuantity);
  const decreaseQuantity = useCartStore((s) => s.decreaseQuantity);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <article className="flex gap-4 border-b border-border py-6">
      <Link
        href={`/products/${item.slug}`}
        className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface sm:h-32 sm:w-28"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {item.brand}
        </p>
        <Link href={`/products/${item.slug}`} className="mt-1 truncate font-medium">
          {item.name}
        </Link>
        <p className="mt-1 text-sm font-semibold">{formatPrice(item.price)}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <QuantitySelector
            value={item.quantity}
            max={item.stock}
            onChange={(value) => {
              if (value < item.quantity) decreaseQuantity(item.productId);
              else if (value > item.quantity) increaseQuantity(item.productId);
              else setQuantity(item.productId, value);
            }}
          />
          <div className="flex items-center gap-4">
            <p className="text-sm font-semibold">
              {formatPrice(item.price * item.quantity)}
            </p>
            <button
              type="button"
              onClick={() => removeItem(item.productId)}
              className="text-sm text-muted underline-offset-4 hover:text-accent hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
