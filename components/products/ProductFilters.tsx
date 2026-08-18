"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProductFilters } from "@/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useTransition } from "react";

type Facet = { name: string; slug: string; count: number };

export function ProductFilters({
  categories,
  brands,
  current,
}: {
  categories: Facet[];
  brands: Facet[];
  current: ProductFilters;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  function update(updates: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  function onPrice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const min = String(form.get("minPrice") ?? "").trim();
    const max = String(form.get("maxPrice") ?? "").trim();
    update({ minPrice: min || undefined, maxPrice: max || undefined });
  }

  return (
    <div className={`space-y-8 ${pending ? "opacity-70" : ""}`}>
      <FilterGroup title="Category">
        <FacetButton
          label="All"
          active={!current.category}
          onClick={() => update({ category: undefined })}
        />
        {categories.map((category) => (
          <FacetButton
            key={category.slug}
            label={`${category.name} (${category.count})`}
            active={current.category === category.slug}
            onClick={() => update({ category: category.slug })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Brand">
        <FacetButton
          label="All"
          active={!current.brand}
          onClick={() => update({ brand: undefined })}
        />
        {brands.map((brand) => (
          <FacetButton
            key={brand.slug}
            label={`${brand.name} (${brand.count})`}
            active={current.brand === brand.slug}
            onClick={() => update({ brand: brand.slug })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        <form onSubmit={onPrice} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Input
              name="minPrice"
              type="number"
              min={0}
              defaultValue={current.minPrice ?? ""}
              placeholder="Min"
              className="rounded-xl"
            />
            <Input
              name="maxPrice"
              type="number"
              min={0}
              defaultValue={current.maxPrice ?? ""}
              placeholder="Max"
              className="rounded-xl"
            />
          </div>
          <Button type="submit" variant="outline" size="sm" className="w-full">
            Apply
          </Button>
        </form>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
        {title}
      </p>
      <div className="flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

function FacetButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-2 text-left text-sm transition ${
        active
          ? "bg-primary text-primary-foreground"
          : "hover:bg-foreground/5"
      }`}
    >
      {label}
    </button>
  );
}
