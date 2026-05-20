"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { ProductRecord } from "@/types";

export function ProductCard({ product }: { product: ProductRecord }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block"
    >
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className="glass-strong mesh-panel overflow-hidden rounded-[2.2rem] p-3"
      >
        <div className="relative aspect-[4/4.7] overflow-hidden rounded-[1.8rem]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent" />
          <div className="absolute top-3 left-3 rounded-full border border-white/45 bg-white/20 px-3 py-1 text-[11px] font-medium tracking-[0.24em] text-white uppercase backdrop-blur-sm">
            {product.category}
          </div>
          <div className="absolute top-3 right-3 rounded-full bg-black/70 p-2 text-white">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
        <div className="flex items-start justify-between gap-4 px-2 pt-4 pb-2">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted">{product.brand}</p>
            <h3 className="mt-2 text-lg font-semibold leading-6">{product.name}</h3>
            <p className="mt-2 max-w-[24ch] text-sm leading-6 text-muted">{product.specs[0]}</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-2 pb-2">
          <span className="text-lg font-semibold">{formatCurrency(product.price)}</span>
          <span className="flex items-center gap-1 text-sm text-muted">
            <Star className="h-4 w-4 fill-current text-amber-400" />
            {product.rating}
          </span>
        </div>
      </motion.article>
    </Link>
  );
}
