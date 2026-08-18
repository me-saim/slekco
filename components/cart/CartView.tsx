"use client";

import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useHasHydrated } from "@/lib/use-has-hydrated";
import { selectTotalItems, selectTotalPrice, useCartStore } from "@/store/cart-store";
import Link from "next/link";

export function CartView() {
  const items = useCartStore((s) => s.items);
  const hydrated = useHasHydrated();

  if (!hydrated) {
    return (
      <Container className="py-16">
        <div className="h-40 animate-pulse rounded-3xl bg-foreground/5" />
      </Container>
    );
  }

  const subtotal = selectTotalPrice(items);
  const count = selectTotalItems(items);

  return (
    <Container className="py-12 lg:py-16">
      <h1 className="font-display text-4xl sm:text-5xl">Your cart</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border bg-surface px-6 py-20 text-center">
          <h2 className="font-display text-3xl">Your cart is empty</h2>
          <p className="mt-3 text-sm text-muted">
            Add something from the marketplace and it will live here.
          </p>
          <Link href="/products" className={buttonClassName({ className: "mt-6" })}>
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="rounded-3xl border border-border bg-surface px-5 sm:px-6">
            {items.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
          </div>
          <CartSummary subtotal={subtotal} itemCount={count} />
        </div>
      )}
    </Container>
  );
}
