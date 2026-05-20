import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-[linear-gradient(180deg,rgba(255,249,242,0.45),rgba(255,255,255,0.72))]">
      <div className="section-shell grid gap-8 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-muted">Studio Commerce</p>
          <h3 className="mt-3 max-w-lg text-2xl font-semibold">Curated shoes, heels, and wear collections with a more editorial shopping experience.</h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
            Built for a focused fashion shopping experience with motion, glass surfaces, styled image blocks, category filters, admin controls, and a modern demo checkout flow.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Explore</h4>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Checkout</h4>
          <p className="mt-4 text-sm leading-7 text-muted">
            Demo Visa checkout is enabled. Use card number <span className="font-semibold text-foreground">4242 4242 4242 4242</span> with any future date and CVC to place a styled sample order.
          </p>
        </div>
      </div>
    </footer>
  );
}
