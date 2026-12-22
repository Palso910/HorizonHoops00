import type { Metadata } from "next";
import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Drop 0 « Rise Above — Vol. 1 » : t-shirt, hoodie zippé et sac. Streetwear premium imprimé à la demande.",
  alternates: { canonical: "/shop" },
};

export default function Shop() {
  const groups = [
    { id: "hauts", index: "01", title: "Hauts", items: PRODUCTS.filter((p) => p.category === "hauts") },
    { id: "sacs", index: "02", title: "Sacs", items: PRODUCTS.filter((p) => p.category === "sacs") },
  ];

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-5 md:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
            <span>Drop 0</span>
            <span>Rise Above — Vol. 01</span>
            <span>03 pièces</span>
          </div>
          <div className="flex items-end justify-between gap-6 pt-8">
            <h1 className="display text-[30vw] leading-[0.72] md:text-[17vw]">Shop</h1>
            <p className="serif hidden pb-3 text-right text-3xl leading-[0.95] text-detail md:block lg:text-4xl">
              Rise
              <br />
              Above.
            </p>
          </div>
          <div className="mt-8 grid gap-6 border-t border-ink/20 pt-5 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-lg text-sm leading-relaxed text-muted">
              Le Drop 0 réunit trois pièces pensées comme un seul uniforme : un tee, un hoodie zippé, un sac. Un repère discret, un tracé de terrain, rien de plus.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              <span>Imprimé à la commande</span>
              <span>Livraison Europe</span>
              <span>Chartres</span>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-line">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-[11px] font-semibold uppercase tracking-[0.2em]">
          <span className="text-muted">Filtrer :</span>
          <a href="#drop-0" className="hover:text-detail">Tout (03)</a>
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="hover:text-detail">{g.title} (0{g.items.length})</a>
          ))}
        </div>
      </div>

      <div id="drop-0" className="wrap py-12 md:py-16">
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-32 pb-16 last:pb-0" aria-label={g.title}>
            <SectionHead index={g.index} title={g.title} />
            <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-3">
              {g.items.map((p, i) => (
                <FadeIn key={p.slug} delay={i * 0.06}>
                  <ProductCard product={p} index={i} />
                </FadeIn>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Marquee
        className="bg-ink text-base"
        items={["Beyond the Court", "Rise Above", "Chartres", "Drop 0", "Imprimé à la commande"]}
        reverse
      />

      <section className="wrap py-16 md:py-24">
        <div className="grid items-center gap-8 border border-ink/15 p-6 md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <p className="eyebrow">Le drop complet</p>
            <p className="serif mt-3 text-4xl leading-[0.95] md:text-6xl">
              Un uniforme.
              <br />
              Pas un déguisement.
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Trois pièces, un seul langage. Porte-les ensemble ou séparément : le drop est pensé pour se compléter.
            </p>
          </div>
          <Link href="/about" className="link-line md:self-end">
            L&apos;histoire de la maison <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
