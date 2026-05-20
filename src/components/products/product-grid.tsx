"use client";

import { motion } from "framer-motion";
import { ProductRecord } from "@/types";
import { ProductCard } from "@/components/products/product-card";

export function ProductGrid({ products }: { products: ProductRecord[] }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {products.map((product) => (
        <motion.div
          key={product._id}
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
