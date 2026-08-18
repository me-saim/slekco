import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Guest checkout for the Slekco marketplace.",
};

export default function CheckoutPage() {
  return (
    <Container className="py-12 lg:py-16">
      <h1 className="mb-8 font-display text-4xl sm:text-5xl">Checkout</h1>
      <CheckoutForm />
    </Container>
  );
}
