"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { SHIPPING_FEE } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

export function CartPageClient() {
  const { items, removeItem, updateQuantity } = useCartStore((state) => state);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal > 0 ? subtotal + SHIPPING_FEE : 0;

  if (!items.length) {
    return (
      <div className="glass rounded-[2rem] p-8 text-center">
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <p className="mt-3 text-muted">Browse products and add a few favorites to start checkout.</p>
        <Link href="/products" className="btn-primary mt-6">
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.7fr_0.9fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item._id} className="glass grid gap-4 rounded-[2rem] p-4 md:grid-cols-[120px_1fr_auto]">
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="120px" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-muted">In cart</p>
              <h3 className="mt-2 text-xl font-semibold">{item.name}</h3>
              <p className="mt-2 text-sm text-muted">{formatCurrency(item.price)} each</p>
            </div>
            <div className="flex flex-col items-end justify-between gap-4">
              <button type="button" onClick={() => removeItem(item._id)} className="text-sm text-muted">
                <Trash2 className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-3 rounded-full border border-black/10 px-3 py-2">
                <button type="button" onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-6 text-center">{item.quantity}</span>
                <button type="button" onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="glass h-fit rounded-[2rem] p-6">
        <h3 className="text-xl font-semibold">Order summary</h3>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Shipping</span>
            <span>{formatCurrency(SHIPPING_FEE)}</span>
          </div>
          <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
        <Link href="/checkout" className="btn-primary mt-6 w-full">
          Continue to checkout
        </Link>
      </aside>
    </div>
  );
}
