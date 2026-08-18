import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export default function ProductNotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl">Product not found</h1>
      <p className="mt-3 text-sm text-muted">
        This product is not in the catalogue, or the link is outdated.
      </p>
      <Link href="/products" className={buttonClassName({ className: "mt-6" })}>
        Back to products
      </Link>
    </Container>
  );
}
