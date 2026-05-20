"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SHIPPING_FEE } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

type CheckoutFormValues = {
  fullName: string;
  address: string;
  phone: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

export function CheckoutForm() {
  const router = useRouter();
  const { items } = useCartStore((state) => state);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + SHIPPING_FEE;

  async function onSubmit(values: CheckoutFormValues) {
    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          shipping: {
            fullName: values.fullName,
            address: values.address,
            phone: values.phone,
          },
          payment: {
            cardName: values.cardName,
            cardNumber: values.cardNumber,
            expiry: values.expiry,
            cvv: values.cvv,
          },
        }),
      });

      const data = (await response.json().catch(() => null)) as { error?: string; url?: string } | null;

      if (!response.ok) {
        throw new Error(data?.error || "Checkout failed");
      }

      if (!data?.url) {
        throw new Error("Stripe checkout URL was not returned by the server.");
      }

      router.push(data.url);
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Checkout failed");
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_0.8fr]">
      <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-[2rem] p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Secure checkout</p>
        <h1 className="mt-2 text-3xl font-semibold">Shipping details</h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          Complete the form below to simulate a Visa payment. No real transaction is processed, but the order will be
          saved and marked as paid.
        </p>
        <div className="mt-8 grid gap-4">
          <div>
            <input className="input" placeholder="Full name" {...register("fullName", { required: true })} />
            {errors.fullName && <p className="mt-2 text-sm text-red-600">Full name is required.</p>}
          </div>
          <div>
            <textarea className="input min-h-32" placeholder="Address" {...register("address", { required: true })} />
            {errors.address && <p className="mt-2 text-sm text-red-600">Address is required.</p>}
          </div>
          <div>
            <input className="input" placeholder="Phone number" {...register("phone", { required: true })} />
            {errors.phone && <p className="mt-2 text-sm text-red-600">Phone number is required.</p>}
          </div>
        </div>
        <div className="mt-8 rounded-[1.5rem] bg-white/65 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-muted">Demo Visa payment</p>
              <h2 className="mt-1 text-xl font-semibold">Card details</h2>
            </div>
            <span className="rounded-full bg-[#1434CB] px-3 py-1 text-xs font-semibold text-white">VISA</span>
          </div>
          <p className="mt-3 text-sm text-muted">Use `4242 4242 4242 4242` or any Visa-style number starting with 4.</p>
          <div className="mt-5 grid gap-4">
            <div>
              <input className="input" placeholder="Name on card" {...register("cardName", { required: true })} />
              {errors.cardName && <p className="mt-2 text-sm text-red-600">Cardholder name is required.</p>}
            </div>
            <div>
              <input
                className="input"
                placeholder="Card number"
                inputMode="numeric"
                {...register("cardNumber", {
                  required: true,
                  validate: (value) => /^4\d{12}(\d{3})?$/.test(value.replace(/\s+/g, "")) || "Enter a valid Visa test number.",
                })}
              />
              {errors.cardNumber && <p className="mt-2 text-sm text-red-600">{errors.cardNumber.message || "Card number is required."}</p>}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <input
                  className="input"
                  placeholder="MM/YY"
                  {...register("expiry", {
                    required: true,
                    validate: (value) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(value) || "Use MM/YY format.",
                  })}
                />
                {errors.expiry && <p className="mt-2 text-sm text-red-600">{errors.expiry.message || "Expiry is required."}</p>}
              </div>
              <div>
                <input
                  className="input"
                  placeholder="CVV"
                  inputMode="numeric"
                  {...register("cvv", {
                    required: true,
                    validate: (value) => /^\d{3,4}$/.test(value) || "Enter a valid CVV.",
                  })}
                />
                {errors.cvv && <p className="mt-2 text-sm text-red-600">{errors.cvv.message || "CVV is required."}</p>}
              </div>
            </div>
          </div>
        </div>
        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        <button type="submit" disabled={loading} className="btn-primary mt-6">
          {loading ? "Processing payment..." : "Pay now"}
        </button>
      </form>

      <aside className="glass h-fit rounded-[2rem] p-6">
        <h2 className="text-xl font-semibold">Your items</h2>
        <div className="mt-6 space-y-3 text-sm">
          {items.map((item) => (
            <div key={item._id} className="flex justify-between gap-4">
              <span className="text-muted">
                {item.name} x {item.quantity}
              </span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between pt-3">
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
      </aside>
    </div>
  );
}
