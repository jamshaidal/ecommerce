"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, ProductRecord } from "@/types";

type CartState = {
  items: CartItem[];
  addItem: (product: ProductRecord) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((item) => item._id === product._id);

          if (existing) {
            return {
              items: state.items.map((item) =>
                item._id === product._id
                  ? {
                      ...item,
                      quantity: Math.min(item.quantity + 1, item.stock),
                    }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                _id: product._id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                image: product.images[0],
                quantity: 1,
                stock: product.stock,
              },
            ],
          };
        }),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item._id === productId
              ? {
                  ...item,
                  quantity: Math.max(1, Math.min(quantity, item.stock)),
                }
              : item,
          ),
        })),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item._id !== productId),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "studio-commerce-cart",
    },
  ),
);
