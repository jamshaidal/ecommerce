import { ProductForm } from "@/components/admin/product-form";
import { requireAdmin } from "@/lib/auth";

export default async function AdminNewProductPage() {
  await requireAdmin();

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-muted">Add product</p>
      <h1 className="mt-2 text-4xl font-semibold">Create a new catalog item</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        Use external image URLs or upload local images, set merchandising flags, and keep product detail copy polished.
      </p>
      <div className="mt-8">
        <ProductForm />
      </div>
    </div>
  );
}
