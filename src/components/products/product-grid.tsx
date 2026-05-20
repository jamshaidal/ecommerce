"use client";

import { motion } from "framer-motion";
import { ProductRecord } from "@/types";
import { ProductCard } from "@/components/products/product-card";

export function ProductGrid({ products }: { products: ProductRecord[] }) {
  if (!products.length) {
    return (
      <div className="glass-strong rounded-[2rem] px-6 py-12 text-center">
        <h3 className="text-2xl font-semibold">No products found</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted">
          Try changing the category, brand, or price filters to bring more items back into view.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {products.map((product) => (
        <motion.div key={product._id}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
