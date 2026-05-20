"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[rgba(255,249,242,0.74)] backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-[1.3rem] border border-black/10 bg-white/70 shadow-sm">
            <Image src="/brand-mark.svg" alt="Studio Commerce logo" width={46} height={46} priority />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">Studio Commerce</p>
            <p className="text-sm font-semibold text-foreground">Luxury footwear and styled wear</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "tab-link rounded-full px-4 py-2 text-sm font-medium",
                pathname === link.href ? "is-active" : "text-muted",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/cart" className="btn-secondary px-4 py-3 shadow-sm">
          <ShoppingBag className="h-4 w-4" />
          Cart ({cartCount})
        </Link>
      </div>
    </header>
  );
}
