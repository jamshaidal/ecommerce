import Link from "next/link";
import { redirect } from "next/navigation";
import { formatCurrency } from "@/lib/utils";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string; payment?: string; total?: string }>;
}) {
  const { orderId, payment, total } = await searchParams;

  if (!orderId) {
    redirect("/products");
  }

  return (
    <div className="section-shell py-20">
      <div className="glass mx-auto max-w-2xl rounded-[2rem] p-10 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Payment received</p>
        <h1 className="mt-2 text-4xl font-semibold">Your order is confirmed.</h1>
        <p className="mt-4 text-sm leading-7 text-muted">
          Your demo Visa payment was approved instantly. Order{" "}
          <span className="font-medium text-foreground">{orderId}</span> has been stored{payment === "simulated" ? " as a simulated paid order" : ""}.
        </p>
        {total ? <p className="mt-3 text-sm text-muted">Charged amount: <span className="font-semibold text-foreground">{formatCurrency(Number(total))}</span></p> : null}
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/products" className="btn-primary">
            Continue shopping
          </Link>
          <Link href="/admin/orders" className="btn-secondary">
            Review orders
          </Link>
        </div>
      </div>
    </div>
  );
}
