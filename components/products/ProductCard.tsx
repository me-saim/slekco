"use client";

import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { StarRating } from "@/components/ui/star-rating";
import { formatPrice } from "@/lib/format";
import type { ProductWithRelations } from "@/lib/queries";
import { catalogueImage } from "@/lib/images";
import { discountPercent } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export function ProductCard({ product }: { product: ProductWithRelations }) {
  const addItem = useCartStore((s) => s.addItem);
  const off = discountPercent(product.price, product.originalPrice);

  function addToCart() {
    if (product.stock <= 0) {
      toast.error("This product is out of stock");
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand.name,
      image: catalogueImage(product.image),
      price: product.price,
      originalPrice: product.originalPrice,
      stock: product.stock,
    });
    toast.success("Product added to cart");
  }

  return (
    <article className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative overflow-hidden rounded-2xl bg-surface"
      >
        <SafeImage
          src={product.image}
          alt={product.name}
          className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {off > 0 ? (
          <Badge tone="sale" className="absolute left-3 top-3">
            {off}% off
          </Badge>
        ) : null}
        {product.stock <= 0 ? (
          <Badge tone="muted" className="absolute right-3 top-3">
            Sold out
          </Badge>
        ) : null}
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
          {product.brand.name}
        </p>
        <Link href={`/products/${product.slug}`} className="mt-1 line-clamp-2 text-sm font-medium leading-5">
          {product.name}
        </Link>
        <div className="mt-2">
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[15px] font-semibold">{formatPrice(product.price)}</span>
          {off > 0 ? (
            <span className="text-sm text-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={addToCart}
          disabled={product.stock <= 0}
          className={buttonClassName({
            variant: "outline",
            size: "sm",
            className: "mt-3 w-full",
          })}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to cart
        </button>
      </div>
    </article>
  );
}
