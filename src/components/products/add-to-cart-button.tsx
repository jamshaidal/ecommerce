"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { ProductRecord } from "@/types";
import { useCartStore } from "@/store/cart-store";

export function AddToCartButton({ product }: { product: ProductRecord }) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <button
      type="button"
      onClick={() => {
        addItem(product);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      className="btn-primary w-full"
      disabled={product.stock < 1}
    >
      <ShoppingBag className="h-4 w-4" />
      {product.stock < 1 ? "Out of stock" : added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
