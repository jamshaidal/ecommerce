import { OrderStatusForm } from "@/components/admin/order-status-form";
import { requireAdmin } from "@/lib/auth";
import { getOrders } from "@/lib/queries";
import { formatCurrency } from "@/lib/utils";

export default async function AdminOrdersPage() {
  await requireAdmin();
  const orders = await getOrders();

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-muted">Orders</p>
      <h1 className="mt-2 text-4xl font-semibold">Manage customer orders</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        Review every paid demo checkout, update fulfillment status, and keep customer details visible in one place.
      </p>
      <div className="mt-8 space-y-4">
        {!orders.length ? (
          <div className="glass rounded-[2rem] p-8 text-center text-sm text-muted">No orders yet. Complete a demo checkout and it will appear here.</div>
        ) : null}
        {orders.map((order) => (
          <div key={order._id} className="glass rounded-[2rem] p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Order #{order._id.slice(-6).toUpperCase()}</h2>
                <p className="mt-1 text-sm text-muted">
                  {order.shipping.fullName} · {order.shipping.phone} · {order.paymentStatus}
                </p>
              </div>
              <OrderStatusForm order={order} />
            </div>
            <div className="mt-5 grid gap-3 text-sm">
              {order.items.map((item) => (
                <div key={`${item.productId}-${item.name}`} className="flex justify-between rounded-[1.2rem] bg-white/70 px-4 py-3">
                  <span className="text-muted">
                    {item.name} x {item.quantity}
                  </span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <span className="rounded-full bg-white/70 px-4 py-2">Total {formatCurrency(order.total)}</span>
              <span className="rounded-full bg-white/70 px-4 py-2">{order.shipping.address}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
