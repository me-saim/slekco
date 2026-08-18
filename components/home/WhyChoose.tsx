import { Container } from "@/components/ui/container";
import { Layers, ShieldCheck, Truck } from "lucide-react";

const reasons = [
  {
    icon: Truck,
    title: "Fast delivery",
    body: "Complimentary shipping on orders over ₹1,999. Most metros in 2–4 days.",
  },
  {
    icon: Layers,
    title: "Multiple brands",
    body: "Five independent houses, one checkout. Electronics to beauty, edited not dumped.",
  },
  {
    icon: ShieldCheck,
    title: "Quality products",
    body: "We list fewer SKUs on purpose. If it is here, it passed a real quality bar.",
  },
];

export function WhyChoose() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Why Slekco
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">
            Why choose this marketplace
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-3xl border border-border bg-surface p-7"
            >
              <div className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
