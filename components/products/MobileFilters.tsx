"use client";

import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { ProductFilters } from "@/components/products/ProductFilters";
import type { ProductFilters as Filters } from "@/types";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

type Facet = { name: string; slug: string; count: number };

export function MobileFilters({
  categories,
  brands,
  current,
}: {
  categories: Facet[];
  brands: Facet[];
  current: Filters;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)} className="lg:hidden">
        <SlidersHorizontal className="h-4 w-4" />
        Filter
      </Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Filters" side="left">
        <ProductFilters categories={categories} brands={brands} current={current} />
      </Drawer>
    </>
  );
}
