import { ArrowRight, Package, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { Newsletter } from "@/components/Newsletter";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn, RevealText } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/catalog";
import { eur } from "@/lib/utils";
import { SHIPPING } from "@/lib/site";

const TRUST = [
  { Icon: Truck, t: "Livraison Europe", d: `Offerte dès ${eur(SHIPPING.freeFromCents)}` },
  { Icon: RefreshCcw, t: "Retours 14 jours", d: "Après réception" },
  { Icon: ShieldCheck, t: "Paiement sécurisé", d: "Stripe · achat sans compte" },
  { Icon: Package, t: "Fait à la commande", d: "Zéro surproduction" },
];

export default function Home() {
  return (
    <>
      <section className="wrap relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16">
        <p className="eyebrow mb-6">Paris · Drop 0 · Rise Above — Vol. 01</p>
        <h1 className="text-[22vw] leading-[0.85] md:text-[13vw]">
          <RevealText text="Beyond" /><br /><RevealText text="the Court." delay={0.2} />
        </h1>
        <div className="mt-10 h-px origin-left bg-ink/80" />
        <FadeIn delay={0.5} className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-base text-muted md:text-lg">
            Streetwear né à Paris, inspiré du basket. Pour ceux qui travaillent les heures que personne ne voit.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/shop">Découvrir le Drop 0 <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/about">L&apos;histoire</Link></Button>
          </div>
        </FadeIn>
        <span aria-hidden className="absolute bottom-10 right-5 hidden h-3 w-3 rounded-full bg-orange md:block md:right-8" />
      </section>

      <Marquee />

      <section className="wrap py-20 md:py-28" aria-labelledby="drop">
        <div className="mb-10 flex items-end justify-between">
          <h2 id="drop" className="text-5xl md:text-7xl"><RevealText text="Drop 0" /></h2>
          <Link href="/shop" className="hidden text-[12px] font-semibold uppercase tracking-wider2 underline underline-offset-8 md:block">Tout voir</Link>
        </div>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {PRODUCTS.map((p, i) => <FadeIn key={p.slug} delay={i * 0.08}><ProductCard product={p} priority={i === 0} /></FadeIn>)}
        </div>
      </section>

      <section className="border-y border-line bg-card py-20 md:py-28" aria-labelledby="story">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <p className="eyebrow mb-4">L&apos;histoire</p>
            <h2 id="story" className="text-5xl leading-[0.95] md:text-7xl"><RevealText text="Pas du merch. Une maison." /></h2>
            <p className="mt-6 font-script text-3xl text-detail">Rise above.</p>
          </div>
          <FadeIn className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>Horizon Hoops est née à Paris, sur les terrains, dans les salles vides, entre deux cours. Une marque indépendante construite sur ce que le basket apprend : l&apos;ambition, la progression, le dépassement de soi.</p>
            <p>Chaque pièce porte un repère discret et un tracé de terrain. Pas de logo partout. Juste ce qu&apos;il faut, là où il faut.</p>
            <Link href="/about" className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider2 text-ink underline underline-offset-8">Lire la suite <ArrowRight className="h-4 w-4" /></Link>
          </FadeIn>
        </div>
      </section>

      <section className="wrap py-14" aria-label="Nos engagements">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {TRUST.map(({ Icon, t, d }) => (
            <li key={t} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-detail" aria-hidden />
              <div><p className="text-sm font-semibold">{t}</p><p className="text-xs text-muted">{d}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-10 pt-6" aria-labelledby="nl">
        <div className="flex flex-col gap-8 border-t border-line pt-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="nl" className="text-4xl md:text-5xl">Prochain drop ?</h2>
            <p className="mt-2 text-sm text-muted">Un email quand ça sort. Rien d&apos;autre.</p>
          </div>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
