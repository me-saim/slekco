"use client";

import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useHasHydrated } from "@/lib/use-has-hydrated";
import { selectTotalItems, useCartStore } from "@/store/cart-store";
import { Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type NavItem = { name: string; slug: string };

export function Header({
  categories,
  brands,
}: {
  categories: NavItem[];
  brands: NavItem[];
}) {
  const pathname = usePathname();
  return <HeaderChrome key={pathname} categories={categories} brands={brands} />;
}

function HeaderChrome({
  categories,
  brands,
}: {
  categories: NavItem[];
  brands: NavItem[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const count = selectTotalItems(items);
  const hydrated = useHasHydrated();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const value = query.trim();
    router.push(value ? `/products?search=${encodeURIComponent(value)}` : "/products");
    setSearchOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full hover:bg-foreground/5 lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="flex flex-col gap-1.5">
            <span className="block h-px w-5 bg-foreground" />
            <span className="block h-px w-4 bg-foreground" />
            <span className="block h-px w-5 bg-foreground" />
          </span>
        </button>

        <Link href="/" className="font-display text-[26px] leading-none tracking-tight">
          Slekco
        </Link>

        <nav className="ml-6 hidden items-center gap-6 text-sm lg:flex">
          <Link
            href="/products"
            className={cn(
              "hover:text-primary",
              pathname.startsWith("/products") && "text-primary",
            )}
          >
            Shop
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="text-foreground/80 hover:text-primary"
            >
              {category.name}
            </Link>
          ))}
          <Link href="/contact" className="text-foreground/80 hover:text-primary">
            Contact
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <form onSubmit={onSearch} className="relative hidden w-64 xl:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the marketplace"
              className="pl-10"
              aria-label="Search products"
            />
          </form>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-foreground/5 xl:hidden"
            onClick={() => setSearchOpen((open) => !open)}
            aria-label="Search"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>
          <Link
            href="/cart"
            className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-foreground/5"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {hydrated && count > 0 ? (
              <span className="absolute right-1.5 top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-foreground">
                {count}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      {searchOpen ? (
        <div className="border-t border-border px-4 py-3 xl:hidden">
          <form onSubmit={onSearch}>
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands…"
              aria-label="Search products"
            />
          </form>
        </div>
      ) : null}

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} title="Menu" side="left">
        <div className="flex flex-col gap-6 text-[15px]">
          <Link href="/products" className="font-medium" onClick={() => setMenuOpen(false)}>
            Shop all
          </Link>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
              Categories
            </p>
            <div className="flex flex-col gap-2.5">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products?category=${category.slug}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
              Brands
            </p>
            <div className="flex flex-col gap-2.5">
              {brands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/products?brand=${brand.slug}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
          <Button onClick={() => setMenuOpen(false)} className="mt-2 w-full">
            Continue shopping
          </Button>
        </div>
      </Drawer>
    </header>
  );
}
