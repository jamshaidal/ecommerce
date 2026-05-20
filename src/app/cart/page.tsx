import { CartPageClient } from "@/components/cart/cart-page-client";

export default function CartPage() {
  return (
    <div className="section-shell py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Cart</p>
        <h1 className="mt-2 text-4xl font-semibold">Review your selections</h1>
      </div>
      <CartPageClient />
    </div>
  );
}
