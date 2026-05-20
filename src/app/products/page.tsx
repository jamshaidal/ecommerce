import { ProductFilters } from "@/components/products/product-filters";
import { ProductGrid } from "@/components/products/product-grid";
import { getDistinctBrands, getProducts } from "@/lib/queries";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}) {
  const params = await searchParams;
  const [products, brands] = await Promise.all([
    getProducts({
      category: params.category,
      brand: params.brand,
      minPrice: params.minPrice ? Number(params.minPrice) : undefined,
      maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    }),
    getDistinctBrands(),
  ]);

  return (
    <div className="section-shell py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Catalog</p>
        <h1 className="mt-2 text-4xl font-semibold">Shop all products</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">Filter by category, brand, or price to refine a larger multi-category catalog.</p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-white/70 px-4 py-2">{products.length} products available</span>
          <span className="rounded-full bg-white/70 px-4 py-2">{brands.length} brands</span>
        </div>
      </div>
      <ProductFilters brands={brands} />
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
