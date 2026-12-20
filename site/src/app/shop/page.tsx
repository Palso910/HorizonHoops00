import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn } from "@/components/Reveal";
import { PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Drop 0 « Rise Above — Vol. 1 » : t-shirt, hoodie zippé et sac. Streetwear premium imprimé à la demande.",
  alternates: { canonical: "/shop" },
};

export default function Shop() {
  const groups = [
    { title: "Hauts", items: PRODUCTS.filter((p) => p.category === "hauts") },
    { title: "Sacs", items: PRODUCTS.filter((p) => p.category === "sacs") },
  ];
  return (
    <div className="wrap py-12 md:py-20">
      <p className="eyebrow">Drop 0 · Rise Above — Vol. 01</p>
      <h1 className="mt-3 text-6xl md:text-8xl">Shop</h1>
      {groups.map((g) => (
        <section key={g.title} className="mt-14" aria-label={g.title}>
          <div className="mb-6 flex items-center gap-4"><h2 className="text-2xl">{g.title}</h2><span className="rule flex-1" /></div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {g.items.map((p, i) => <FadeIn key={p.slug} delay={i * 0.06}><ProductCard product={p} /></FadeIn>)}
          </div>
        </section>
      ))}
    </div>
  );
}
