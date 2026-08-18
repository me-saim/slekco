import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export function PromoBanner() {
  return (
    <section className="py-8">
      <Container>
        <div className="overflow-hidden rounded-[32px] bg-primary px-8 py-12 text-primary-foreground sm:px-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
            The season edit
          </p>
          <h2 className="mt-3 max-w-lg font-display text-4xl leading-tight sm:text-5xl">
            Up to 40% off selected pieces
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-primary-foreground/80">
            A shorter list, better things. Limited quantities on jackets, audio,
            and the home drop.
          </p>
          <Link
            href="/products?sort=popular"
            className={buttonClassName({
              variant: "secondary",
              className: "mt-8 bg-background text-foreground hover:bg-background/90",
            })}
          >
            Shop the offer
          </Link>
        </div>
      </Container>
    </section>
  );
}
