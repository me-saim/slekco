import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity = 1) => {
        const existing = get().items.find((i) => i.productId === item.productId);

        if (existing) {
          const next = Math.min(existing.quantity + quantity, item.stock);
          set({
            items: get().items.map((i) =>
              i.productId === item.productId ? { ...i, quantity: next } : i,
            ),
          });
          return;
        }

        set({
          items: [
            ...get().items,
            { ...item, quantity: Math.min(quantity, item.stock) },
          ],
        });
      },
      removeItem: (productId) =>
        set({ items: get().items.filter((i) => i.productId !== productId) }),
      increaseQuantity: (productId) =>
        set({
          items: get().items.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(i.quantity + 1, i.stock) }
              : i,
          ),
        }),
      decreaseQuantity: (productId) =>
        set({
          items: get().items.flatMap((i) => {
            if (i.productId !== productId) return [i];
            if (i.quantity <= 1) return [];
            return [{ ...i, quantity: i.quantity - 1 }];
          }),
        }),
      setQuantity: (productId, quantity) =>
        set({
          items: get().items.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) }
              : i,
          ),
        }),
      clearCart: () => set({ items: [] }),
    }),
    { name: "slekco-cart" },
  ),
);

export function selectTotalItems(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectTotalPrice(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
