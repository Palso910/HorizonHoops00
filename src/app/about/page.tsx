import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CourtLines } from "@/components/CourtLines";
import { Lookbook } from "@/components/Lookbook";
import { FadeIn } from "@/components/Reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "À propos",
  description: "Horizon Hoops : marque de streetwear indépendante née à Chartres, inspirée de la culture basket parisienne.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { n: "01", t: "Progression", d: "On ne naît pas bon. On le devient, une répétition après l'autre." },
  { n: "02", t: "Sobriété", d: "Un repère discret, un seul emplacement. Le vêtement parle avant la marque." },
  { n: "03", t: "Indépendance", d: "Pas d'investisseurs, pas de recette. Une marque faite à la main, à Chartres." },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <CourtLines className="pointer-events-none absolute -right-52 -top-10 hidden w-[680px] text-ink/[0.08] lg:block" />
        <div className="wrap relative py-10 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
            <span>La maison</span>
            <span>Chartres · France</span>
            <span>Depuis 2026</span>
          </div>
          <h1 className="mt-8 text-[15vw] leading-[0.78] md:text-[9.5vw]">
            Au-delà
            <br />
            <span className="text-detail">du terrain.</span>
          </h1>
          <div className="mt-8 grid gap-6 border-t border-ink/20 pt-5 md:grid-cols-[1fr_1fr] md:items-end">
            <p className="serif max-w-[16ch] text-3xl leading-[0.95] md:text-4xl">Rise above.</p>
            <p className="max-w-md text-sm leading-relaxed text-muted md:justify-self-end">
              Horizon Hoops est une marque de streetwear indépendante, née à Chartres et inspirée de la culture basket parisienne.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:py-24">
        <div>
          <p className="eyebrow">01 / L&apos;origine</p>
          <p className="serif mt-5 text-4xl leading-[0.95]">Pas du merch.<br />Une maison.</p>
        </div>
        <FadeIn className="space-y-5 text-[15px] leading-relaxed">
          <p>Horizon Hoops est née à Chartres, entre un carnet de dessin et les terrains de basket parisiens. Une marque construite sur ce que le basket enseigne : l&apos;ambition, la progression, le dépassement de soi.</p>
          <p>Le nom dit tout. L&apos;horizon, c&apos;est la ligne qu&apos;on cherche à franchir. Les hoops, c&apos;est le chemin pour y arriver. Le symbole reprend les deux : un cercle, un arc, une ligne d&apos;horizon et un point orange, le tir qui s&apos;arme.</p>
          <p>Chaque pièce porte un repère discret et un tracé de terrain. Pas de logo partout. Juste ce qu&apos;il faut, là où il faut.</p>
        </FadeIn>
      </section>

      <section className="relative overflow-hidden bg-ink text-base">
        <CourtLines className="pointer-events-none absolute -bottom-48 -right-32 w-[680px] text-base/[0.08]" />
        <div className="wrap relative py-16 md:py-24">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base/25 pt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-base/60">
            <span>02 / Le nom</span>
            <span>Horizon · Hoops</span>
          </div>
          <p className="serif mt-10 max-w-4xl text-3xl leading-[1.02] text-base/85 md:text-5xl">
            « L&apos;horizon, c&apos;est la ligne qu&apos;on cherche à franchir. Les hoops, c&apos;est le chemin pour y arriver. »
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.n} className="border-t border-base/20 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-2xl">{v.t}</h2>
                  <span className="num text-base/50">{v.n}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-base/60">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div className="relative aspect-[4/5] overflow-hidden bg-white">
          <Image src="/products/hoodie-black-1.webp" alt="Hoodie zippé Beyond the Court" fill sizes="(min-width:768px) 48vw, 100vw" className="object-contain p-8" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="eyebrow">03 / Le Drop 0</p>
          <h2 className="mt-4 text-5xl leading-[0.9] md:text-7xl">Rise Above<br /><span className="serif normal-case text-detail">Vol. 01</span></h2>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Le premier drop réunit un t-shirt, un hoodie zippé et un sac à cordon. Trois pièces fabriquées à la demande, après ta commande, dans nos ateliers partenaires en Europe (Espagne, Lettonie, Royaume-Uni) ou en Amérique du Nord selon ta localisation : on ne fabrique que ce qui est acheté.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-px bg-line">
            {[["Pièces", "03"], ["Production", "À la demande"], ["Hébergement", "Vercel"], ["Basée à", "Chartres, FR"]].map(([k, v]) => (
              <div key={k} className="bg-base p-4">
                <dt className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">{k}</dt>
                <dd className="mt-1 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/shop">Voir le shop</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/account">Mon compte</Link></Button>
          </div>
        </div>
      </section>

      <Lookbook variant="full" />

      <section className="border-t border-line">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-end">
          <p className="display text-[15vw] leading-[0.8] md:text-[8vw]">Beyond<br />the Court.</p>
          <p className="serif max-w-xs text-2xl leading-tight text-muted md:text-right">Le terrain n&apos;est que le début.</p>
        </div>
      </section>
    </>
  );
}
