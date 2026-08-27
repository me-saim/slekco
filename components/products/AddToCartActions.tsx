"use client";

import { buttonClassName } from "@/components/ui/button";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import type { ProductWithRelations } from "@/lib/queries";
import { catalogueImage } from "@/lib/images";
import { useCartStore } from "@/store/cart-store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export function AddToCartActions({ product }: { product: ProductWithRelations }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);

  const payload = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    brand: product.brand.name,
    image: catalogueImage(product.image),
    price: product.price,
    originalPrice: product.originalPrice,
    stock: product.stock,
  };

  function add() {
    if (product.stock <= 0) {
      toast.error("This product is out of stock");
      return;
    }
    addItem(payload, quantity);
    toast.success("Product added to cart");
  }

  function buyNow() {
    add();
    router.push("/cart");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted">Quantity</span>
        <QuantitySelector
          value={quantity}
          max={Math.max(1, product.stock)}
          onChange={setQuantity}
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={add}
          disabled={product.stock <= 0}
          className={buttonClassName({ size: "lg", className: "flex-1" })}
        >
          Add to cart
        </button>
        <button
          type="button"
          onClick={buyNow}
          disabled={product.stock <= 0}
          className={buttonClassName({
            variant: "secondary",
            size: "lg",
            className: "flex-1",
          })}
        >
          Buy now
        </button>
      </div>
    </div>
  );
}
