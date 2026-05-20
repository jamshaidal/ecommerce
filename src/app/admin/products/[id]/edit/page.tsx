import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { requireAdmin } from "@/lib/auth";
import { getProductById } from "@/lib/queries";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-muted">Edit product</p>
      <h1 className="mt-2 text-4xl font-semibold">{product.name}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">Update catalog content, inventory, visual assets, and homepage featuring without leaving the admin area.</p>
      <div className="mt-8">
        <ProductForm product={product} />
      </div>
    </div>
  );
}
