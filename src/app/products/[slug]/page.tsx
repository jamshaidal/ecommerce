import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/products/add-to-cart-button";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductLookbook } from "@/components/products/product-lookbook";
import { getProductBySlug } from "@/lib/queries";
import { formatCurrency } from "@/lib/utils";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="section-shell grid gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr]">
      <ProductGallery images={product.images} alt={product.name} />
      <div className="space-y-6">
        <div className="glass rounded-[2rem] p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-muted">{product.brand}</p>
          <h1 className="mt-2 text-4xl font-semibold">{product.name}</h1>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted">
            <span>{product.category}</span>
            <span>Rating {product.rating}/5</span>
            <span>{product.stock} in stock</span>
          </div>
          <p className="mt-6 text-3xl font-semibold">{formatCurrency(product.price)}</p>
          <p className="mt-6 text-sm leading-8 text-muted">{product.description}</p>
          <div className="mt-6">
            <AddToCartButton product={product} />
          </div>
          <div className="mt-6 grid gap-3">
            {product.specs.map((spec) => (
              <div key={spec} className="rounded-[1.3rem] bg-white/70 px-4 py-3 text-sm">
                {spec}
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: "Delivery", value: "2-5 business days" },
            { label: "Returns", value: "14-day easy returns" },
            { label: "Support", value: "WhatsApp and admin order tracking" },
          ].map((item) => (
            <div key={item.label} className="glass rounded-[1.6rem] p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted">{item.label}</p>
              <p className="mt-2 text-sm font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
        <ProductLookbook images={product.images} name={product.name} />
      </div>
    </div>
  );
}
