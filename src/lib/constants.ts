import { Category } from "@/types";

export const CATEGORIES: Category[] = [
  "Tops",
  "Jeans",
  "Shoes",
  "Heels",
  "Dresses",
  "Outerwear",
];

export const BRANDS_BY_CATEGORY: Record<Category, string[]> = {
  Tops: ["Urban Pulse", "North Thread", "Canvas Club", "Mono Atelier"],
  Jeans: ["Denim Forge", "Blue Harbor", "Oak Stitch", "Axis Denim"],
  Shoes: ["StrideLab", "Aero Sole", "Peak Lane", "Terra Motion"],
  Heels: ["Velour Step", "Maison Heel", "Luma Muse", "Rose Lane"],
  Dresses: ["Velour House", "Maison Peak", "Off Grid", "Luma Wear"],
  Outerwear: ["North Crest", "Studio Layer", "Oak Atelier", "Haven Cloth"],
};

export const ORDER_STATUSES = ["pending", "paid", "processing", "shipped", "delivered"] as const;
export const SHIPPING_FEE = 15;
export const AUTH_COOKIE = "studio-admin-token";
