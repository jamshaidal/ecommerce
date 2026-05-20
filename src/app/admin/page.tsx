import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getAdminStats, getProducts } from "@/lib/queries";
import { formatCurrency } from "@/lib/utils";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [stats, products] = await Promise.all([getAdminStats(), getProducts({})]);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Dashboard</p>
        <h1 className="mt-2 text-4xl font-semibold">Commerce operations at a glance</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          Manage a larger catalog, monitor paid demo orders, and keep merchandising consistent across fashion and tech collections.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Products", value: stats.productCount.toString() },
          { label: "Orders", value: stats.orderCount.toString() },
          { label: "Paid orders", value: stats.paidOrders.toString() },
          { label: "Inventory value", value: formatCurrency(stats.stockValue) },
        ].map((item) => (
          <div key={item.label} className="glass rounded-[2rem] p-5">
            <p className="text-sm text-muted">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-[2rem] p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Products</h2>
            <p className="mt-1 text-sm text-muted">Showing the latest 12 items from your catalog.</p>
          </div>
          <Link href="/admin/products/new" className="btn-primary">
            Add product
          </Link>
        </div>
        <div className="space-y-4">
          {products.slice(0, 12).map((product) => (
            <div key={product._id} className="grid gap-4 rounded-[1.6rem] bg-white/70 p-4 md:grid-cols-[80px_1.2fr_0.7fr_0.6fr_auto] md:items-center">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="80px" />
              </div>
              <div>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-muted">{product.brand}</p>
              </div>
              <div>
                <p className="text-sm text-muted">{product.category}</p>
                <p className="mt-1 text-xs text-muted">{product.stock} units in stock</p>
              </div>
              <p className="font-medium">{formatCurrency(product.price)}</p>
              <div className="flex gap-3">
                <Link href={`/admin/products/${product._id}/edit`} className="btn-secondary px-4 py-2">
                  Edit
                </Link>
                <form action={`/api/products/${product._id}`} method="post">
                  <input type="hidden" name="_method" value="DELETE" />
                  <button className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white">Delete</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
