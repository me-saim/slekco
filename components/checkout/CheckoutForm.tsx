"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { useHasHydrated } from "@/lib/use-has-hydrated";
import { checkoutSchema } from "@/lib/validations";
import { selectTotalPrice, useCartStore } from "@/store/cart-store";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const hydrated = useHasHydrated();
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-3xl bg-foreground/5" />;
  }

  const subtotal = selectTotalPrice(items);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = checkoutSchema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      address: form.get("address"),
      city: form.get("city"),
      pincode: form.get("pincode"),
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        next[key] = issue.message;
      });
      setErrors(next);
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await response.json();
      if (!response.ok || !json.success) {
        throw new Error(json.error ?? "Could not place order.");
      }
      clearCart();
      toast.success("Order placed");
      router.push(`/checkout/success?order=${json.data.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not place order.");
    } finally {
      setPending(false);
    }
  }

  if (items.length === 0) {
    return (
      <p className="text-muted">
        Your cart is empty. Add products before checking out.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4 rounded-3xl border border-border bg-surface p-6">
        <h2 className="font-display text-2xl">Shipping details</h2>
        <Field label="Full name" error={errors.name}>
          <Input name="name" required placeholder="Name" />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input name="email" type="email" required placeholder="you@email.com" />
        </Field>
        <Field label="Address" error={errors.address}>
          <Input name="address" required placeholder="Street, apartment" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="City" error={errors.city}>
            <Input name="city" required placeholder="City" />
          </Field>
          <Field label="PIN code" error={errors.pincode}>
            <Input name="pincode" required placeholder="560001" />
          </Field>
        </div>
      </div>
      <aside className="h-fit rounded-3xl border border-border bg-surface p-6">
        <h2 className="font-display text-2xl">Your order</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-3">
              <span className="text-muted">
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <Button type="submit" disabled={pending} className="mt-6 w-full">
          {pending ? "Placing order…" : "Place order"}
        </Button>
        <p className="mt-3 text-xs text-muted">
          No payment is processed. This stores a pending order so you can
          demonstrate database writes.
        </p>
      </aside>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-accent">{error}</span> : null}
    </label>
  );
}
