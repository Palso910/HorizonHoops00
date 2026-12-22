import type { Metadata } from "next";
import Link from "next/link";
import { CourtLines } from "@/components/CourtLines";
import { Lookbook } from "@/components/Lookbook";
import { Marquee } from "@/components/Marquee";
import { Newsletter } from "@/components/Newsletter";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Drop 0 — Rise Above Vol. 01",
  description: "Le premier drop Horizon Hoops : T-shirt Rise Above, Hoodie Beyond the Court, Sac Carry the Game. Fabriqué à la demande en Europe. Livraison offerte.",
  alternates: { canonical: "/drop/0" },
};

export default function DropZero() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <CourtLines className="pointer-events-none absolute -right-40 -top-20 hidden w-[620px] text-ink/[0.08] md:block" />
        <div className="wrap relative py-10 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
            <span>Drop 0</span><span>Rise Above · Vol. 01</span><span>Série limitée</span>
          </div>
          <div className="mt-8 grid items-end gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <h1 className="text-[30vw] leading-[0.7] md:text-[17vw]">
              Drop
              <br />
              <span className="text-detail">0.</span>
            </h1>
            <div className="pb-2">
              <p className="serif text-3xl leading-[0.98] md:text-4xl">Le terrain n&apos;est que le début.</p>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                Trois pièces, un seul uniforme. Le tee qui tient, le hoodie qui pèse, le sac qui suit. Dessiné à Chartres, fabriqué à la demande.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg"><Link href="/shop">Voir le shop</Link></Button>
                <Button asChild size="lg" variant="outline"><Link href="/about">L&apos;histoire</Link></Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={["Drop 0", "Rise Above", "Beyond the Court", "Chartres", "Livraison offerte"]} speed="slow" />

      <section className="wrap py-16 md:py-24">
        <SectionHead index="01" title="Les trois pièces" href="/shop" />
        <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.08}><ProductCard product={p} index={i} /></FadeIn>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-base">
        <CourtLines className="pointer-events-none absolute -bottom-48 -left-32 w-[680px] text-base/[0.08]" flip />
        <div className="wrap relative py-16 md:py-24">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base/25 pt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-base/60">
            <span>02 / Le manifeste</span><span>Un uniforme, pas un déguisement.</span>
          </div>
          <p className="serif mt-10 max-w-4xl text-3xl leading-[1.02] text-base/85 md:text-5xl">
            « On ne fait pas des vêtements pour avoir l&apos;air d&apos;un joueur. On en fait pour ceux qui jouent vraiment : les heures vides, les répétitions, le retour au terrain. »
          </p>
          <div className="mt-12 grid gap-8 border-t border-base/20 pt-6 md:grid-cols-3">
            {[["03", "Pièces"], ["01", "Série"], ["100%", "À la demande"]].map(([n, l]) => (
              <div key={l}><p className="font-display text-4xl">{n}</p><p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-base/60">{l}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Lookbook />

      <section className="border-t border-line">
        <div className="wrap grid items-end gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Le signal</p>
            <h2 className="mt-4 text-[16vw] leading-[0.8] sm:text-[12vw] lg:text-[7vw]">Prochain<br /><span className="serif normal-case text-detail">drop ?</span></h2>
          </div>
          <div className="lg:pb-3"><p className="mb-6 text-sm text-muted">Un email quand ça sort. Rien d&apos;autre.</p><Newsletter /></div>
        </div>
      </section>
    </>
  );
}
