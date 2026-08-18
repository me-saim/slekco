import { CartView } from "@/components/cart/CartView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review the items in your Slekco cart.",
};

export default function CartPage() {
  return <CartView />;
}
