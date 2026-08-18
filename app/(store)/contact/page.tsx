import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Slekco studio — product questions, partnerships, press.",
};

export default function ContactPage() {
  return (
    <Container className="grid gap-12 py-12 lg:grid-cols-2 lg:py-20">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Studio
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">Contact</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted">
          Questions about an order, a brand, or carrying Slekco stock? Send a
          note. Messages are stored in the database via a validated API route.
        </p>
        <dl className="mt-8 space-y-3 text-sm">
          <div>
            <dt className="text-muted">Email</dt>
            <dd className="font-medium">hello@slekco.shop</dd>
          </div>
          <div>
            <dt className="text-muted">Hours</dt>
            <dd className="font-medium">Mon–Sat, 10:00–18:00 IST</dd>
          </div>
        </dl>
      </div>
      <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <ContactForm />
      </div>
    </Container>
  );
}
