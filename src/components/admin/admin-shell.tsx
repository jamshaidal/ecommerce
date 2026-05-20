"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const adminLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products/new", label: "Add product" },
  { href: "/admin/orders", label: "Orders" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <div>{children}</div>;
  }

  return (
    <div className="section-shell grid gap-8 py-10 lg:grid-cols-[280px_1fr]">
      <aside className="glass h-fit rounded-[2rem] p-5">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">Admin panel</p>
        <h2 className="mt-2 text-2xl font-semibold">Store control center</h2>
        <nav className="mt-6 flex flex-col gap-2 text-sm">
          {adminLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-2xl px-4 py-3 transition-colors",
                pathname === link.href ? "bg-black text-white" : "hover:bg-white/80",
              )}
            >
              {link.label}
            </Link>
          ))}
          <form action="/api/auth/logout" method="post">
            <button type="submit" className="w-full rounded-2xl px-4 py-3 text-left hover:bg-white/80">
              Logout
            </button>
          </form>
        </nav>
      </aside>
      <div>{children}</div>
    </div>
  );
}
