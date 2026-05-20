import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { ProductGrid } from "@/components/products/product-grid";
import { CATEGORIES } from "@/lib/constants";
import { getFeaturedProducts, getProducts } from "@/lib/queries";

export default async function HomePage() {
  const [featuredProducts, latestShoes, latestHeels] = await Promise.all([
    getFeaturedProducts(6),
    getProducts({ category: "Shoes" }),
    getProducts({ category: "Heels" }),
  ]);

  return (
    <div className="pb-16">
      <section className="section-shell grid gap-8 pt-10 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:pt-14">
        <div className="glass-strong mesh-panel overflow-hidden rounded-[2.7rem] p-8 lg:p-10">
          <div className="eyebrow">
            <Sparkles className="h-4 w-4" />
            Spring editorial drop
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.02] font-semibold tracking-tight md:text-7xl">
            A more luxurious fashion storefront for heels, shoes, and styled wear.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted md:text-lg">
            Discover sculpted footwear, polished dresses, tailored denim, and elevated outerwear inside a richer fashion experience with layered glass panels, motion, and editorial image styling.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/products" className="btn-primary">
              Shop collection
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/admin" className="btn-secondary">
              Open admin panel
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { label: "Curated products", value: "Luxury-led catalog" },
              { label: "Fashion focus", value: "Shoes, heels, and wears" },
              { label: "Studio flow", value: "Admin, cart, checkout" },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.6rem] bg-white/65 p-5 shadow-sm">
                <p className="text-sm text-muted">{item.label}</p>
                <p className="mt-2 text-xl font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <div className="editorial-block floating-card rounded-[2.5rem] p-4">
            <div className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
              <Image
                src={latestHeels[0]?.images[0] ?? latestShoes[0]?.images[0]}
                alt="Editorial heels"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 38vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
              <div className="absolute left-5 right-5 bottom-5 rounded-[1.8rem] border border-white/20 bg-white/16 p-5 text-white backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/70">Editor’s note</p>
                    <h2 className="mt-2 text-2xl font-semibold">Glossy silhouettes and softer styling blocks.</h2>
                  </div>
                  <Zap className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </div>
          <div className="glass-strong floating-card-delayed rounded-[2.5rem] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.24em] text-muted">Experience</p>
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-5 grid gap-4">
              {[
                "Glassmorphism surfaces with stronger depth",
                "Animated product blocks and staggered reveals",
                "Image-first fashion detail layouts",
                "Admin workspace with fashion catalog controls",
              ].map((text) => (
                <div key={text} className="rounded-[1.4rem] border border-black/6 bg-white/78 px-4 py-4 text-sm shadow-sm">
                  {text}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-[linear-gradient(145deg,#163543_0%,#1f6276_44%,#cb7241_100%)] p-6 text-white shadow-2xl">
            <p className="text-sm uppercase tracking-[0.24em] text-white/70">Launch ready</p>
            <h2 className="mt-4 text-3xl font-semibold">Made to feel like a modern fashion campaign, not a starter template.</h2>
            <p className="mt-4 text-sm leading-7 text-white/78">
              The storefront now leans into atmospheric blocks, richer spacing, premium gradients, and sharper product storytelling.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell py-6">
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="glass-strong rounded-[1.8rem] px-5 py-6 text-center text-sm font-medium transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell py-10">
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {[
            { title: "Fashion-only focus", body: "A tighter category mix helps the entire storefront feel deliberate and premium." },
            { title: "Operational admin", body: "Protected login, product CRUD, and order tracking are still ready behind the styling polish." },
            { title: "Ready to scale", body: "The catalog generator and local image sets keep the inventory visually rich without manual repetition." },
          ].map((item) => (
            <div key={item.title} className="glass-strong rounded-[2rem] p-5">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-muted">Featured products</p>
            <h2 className="section-title mt-2">Best-selling picks with a more editorial presentation</h2>
          </div>
          <Link href="/products" className="text-sm font-medium text-primary">
            View all products
          </Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      <section className="section-shell py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-muted">Fresh footwear</p>
            <h2 className="section-title mt-2">New shoes</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">Sharp soles, cleaner blocks, and product cards designed to feel like a premium showroom.</p>
          </div>
          <Link href="/products?category=Shoes" className="text-sm font-medium text-primary">
            View all shoes
          </Link>
        </div>
        <ProductGrid products={latestShoes.slice(0, 6)} />
      </section>

      <section className="section-shell py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-muted">Elegant picks</p>
            <h2 className="section-title mt-2">New heels</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">Styled with softer color, stronger spacing, and richer product surfaces for a more luxurious mood.</p>
          </div>
          <Link href="/products?category=Heels" className="text-sm font-medium text-primary">
            View all heels
          </Link>
        </div>
        <ProductGrid products={latestHeels.slice(0, 6)} />
      </section>

      <section className="section-shell pt-6">
        <div className="glass-strong grid gap-6 rounded-[2.5rem] p-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-muted">Why this build works</p>
            <h2 className="section-title mt-2">A focused fashion storefront feels stronger and more premium.</h2>
            <p className="mt-4 text-sm leading-8 text-muted">
              The revised UI now tells one clear story: elevated footwear, styled wear collections, refined glass surfaces, and a much more intentional high-end rhythm.
            </p>
          </div>
          <div className="grid gap-3">
            {["Responsive browsing on mobile and desktop", "Shoes, heels, dresses, tops, jeans, and outerwear", "Animated sections and premium product cards", "Checkout flow that stores demo paid orders"].map((item) => (
              <div key={item} className="rounded-[1.4rem] bg-white/76 px-4 py-4 text-sm shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
