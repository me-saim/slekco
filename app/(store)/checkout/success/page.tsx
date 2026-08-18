import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <Container className="py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        Thank you
      </p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Order received</h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
        Your order is stored as pending. Payment is intentionally not collected
        for this assessment.
      </p>
      {order ? (
        <p className="mt-4 font-mono text-xs text-muted">Order ID: {order}</p>
      ) : null}
      <Link href="/products" className={buttonClassName({ className: "mt-8" })}>
        Continue shopping
      </Link>
    </Container>
  );
}
