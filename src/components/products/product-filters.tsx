"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "@/lib/constants";

export function ProductFilters({ brands }: { brands: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [brand, setBrand] = useState(searchParams.get("brand") ?? "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");

  function applyFilters() {
    const params = new URLSearchParams(searchParams.toString());

    [["category", category], ["brand", brand], ["minPrice", minPrice], ["maxPrice", maxPrice]].forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const query = params.toString();
    router.push(query ? `/products?${query}` : "/products");
  }

  function resetFilters() {
    setCategory("");
    setBrand("");
    setMinPrice("");
    setMaxPrice("");
    router.push("/products");
  }

  return (
    <div className="glass grid gap-4 rounded-[2rem] p-5 lg:grid-cols-[1.2fr_1fr_0.8fr_0.8fr_auto_auto]">
      <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">All categories</option>
        {CATEGORIES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select className="input" value={brand} onChange={(event) => setBrand(event.target.value)}>
        <option value="">All brands</option>
        {brands.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <input className="input" placeholder="Min $" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} />
      <input className="input" placeholder="Max $" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} />
      <button type="button" onClick={applyFilters} className="btn-primary">
        Apply
      </button>
      <button type="button" onClick={resetFilters} className="btn-secondary">
        Reset
      </button>
    </div>
  );
}
