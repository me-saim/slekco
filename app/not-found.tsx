import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl">Page not found</h1>
      <p className="mt-3 text-sm text-muted">
        That route does not exist in the marketplace.
      </p>
      <Link href="/products" className={buttonClassName({ className: "mt-6" })}>
        Browse products
      </Link>
    </Container>
  );
}
