import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import Link from "next/link";

const footerLinks = {
  Shop: [
    { href: "/products", label: "All products" },
    { href: "/products?category=electronics", label: "Electronics" },
    { href: "/products?category=fashion", label: "Fashion" },
    { href: "/products?category=home-living", label: "Home & Living" },
    { href: "/products?category=beauty", label: "Beauty" },
  ],
  Company: [
    { href: "/contact", label: "Contact" },
    { href: "/products?sort=newest", label: "New arrivals" },
    { href: "/products?sort=popular", label: "Popular" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link href="/" className="font-display text-3xl tracking-tight">
            {site.name}
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
            {site.description}
          </p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {title}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-border">
        <Container className="flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Slekco. All rights reserved.</p>
          <p>A curated marketplace — not a clone of anyone else.</p>
        </Container>
      </div>
    </footer>
  );
}
