import { ArrowRight, Package, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CourtLines } from "@/components/CourtLines";
import { Faq, type FaqItem } from "@/components/Faq";
import { Lookbook } from "@/components/Lookbook";
import { Marquee } from "@/components/Marquee";
import { Newsletter } from "@/components/Newsletter";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/catalog";

const TRUST = [
  { Icon: Truck, t: "Livraison offerte", d: "En Europe, sans minimum" },
  { Icon: RefreshCcw, t: "Retours 14 jours", d: "Après réception" },
  { Icon: ShieldCheck, t: "Paiement sécurisé", d: "Stripe · achat sans compte" },
  { Icon: Package, t: "Fait à la commande", d: "Zéro surproduction" },
];

const VALUES = [
  { n: "01", t: "Progression", d: "On ne naît pas bon. On le devient, une répétition après l'autre." },
  { n: "02", t: "Sobriété", d: "Un repère discret, un seul emplacement. Le vêtement parle avant la marque." },
  { n: "03", t: "Indépendance", d: "Pas d'investisseurs, pas de recette. Une marque faite à la main, à Chartres." },
];

const FAQ: FaqItem[] = [
  { q: "Quand sort le prochain drop ?", a: "Le Drop 0 « Rise Above — Vol. 01 » est en ligne. Le prochain drop sera annoncé d'abord par email et sur Instagram. Pas de date inventée : on ne communique que ce qui est prêt." },
  { q: "Comment taillent les pièces ?", a: "Les hauts sont en coupe unisexe standard. Entre deux tailles, prends la plus grande pour un rendu oversize. Les mesures à plat sont disponibles sur chaque fiche produit, dans le guide des tailles." },
  { q: "Combien de temps pour recevoir ma commande ?", a: "Chaque pièce est imprimée après ta commande : compte 2 à 7 jours ouvrés de fabrication, puis 3 à 6 jours de livraison en Europe. Tu reçois un suivi dès l'expédition." },
  { q: "Puis-je retourner un article ?", a: "Oui, sous 14 jours après réception, dans son état d'origine. Les détails et exceptions sont dans les CGV. Écris à contact pour lancer un retour." },
  { q: "Pourquoi « fait à la commande » ?", a: "Parce qu'on préfère imprimer ce qui est vendu plutôt que produire du stock qui dort. La fabrication a lieu dans nos ateliers partenaires : en priorité en Europe (Espagne, Lettonie, Royaume-Uni), avec des sites en Amérique du Nord pour les commandes locales, et des partenaires internationaux selon les pièces. Moins de surproduction, plus de pièces justes." },
];

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-line">
        <CourtLines className="pointer-events-none absolute -right-52 top-24 hidden w-[760px] text-ink/[0.08] lg:block" />
        <div className="wrap relative pt-5 md:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
            <span>Chartres, France</span>
            <span className="hidden sm:inline">Drop 0 · Rise Above — Vol. 01</span>
            <span>Édition 2026</span>
          </div>

          <div className="grid items-end gap-10 pb-10 pt-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14 lg:pb-14">
            <div className="relative z-10">
              <h1 className="display text-[26vw] leading-[0.76] sm:text-[21vw] lg:text-[13.2vw]">
                RISE
                <br />
                <span className="text-detail">ABOVE.</span>
              </h1>

              <div className="mt-8 flex flex-col gap-6 border-t border-ink/20 pt-6 md:flex-row md:items-start md:justify-between">
                <p className="serif max-w-[13ch] text-3xl leading-[0.95] md:text-4xl">Le terrain n&apos;est que le début.</p>
                <div className="max-w-sm">
                  <p className="text-sm leading-relaxed text-muted">
                    Streetwear indépendant dessiné à Chartres, inspiré du basket parisien. Pour ceux qui travaillent les heures que personne ne voit.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild size="lg"><Link href="/shop">Découvrir le Drop 0 <ArrowRight className="h-4 w-4" /></Link></Button>
                    <Button asChild size="lg" variant="outline"><Link href="/about">L&apos;histoire</Link></Button>
                  </div>
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Livraison offerte en Europe · Retours 14 jours</p>
                </div>
              </div>
            </div>

            <div className="relative pb-6 lg:pb-10">
              <div className="relative aspect-[4/5] overflow-hidden bg-white">
                <Image src="/products/tee-black-1.webp" alt="T-shirt Rise Above du Drop 0" fill priority sizes="(min-width:1024px) 38vw, 100vw" className="object-contain p-6 md:p-10" />
              </div>
              <div className="absolute -bottom-2 -left-2 w-36 border border-ink/20 bg-base p-3 md:-left-6 md:w-44">
                <div className="relative aspect-square bg-white">
                  <Image src="/products/tote-black-1.webp" alt="Sac Carry the Game" fill sizes="160px" className="object-contain p-2" />
                </div>
                <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em]">Sac Carry the Game</p>
                <p className="text-[10px] text-muted">20 € · taille unique</p>
              </div>
              <div className="absolute -right-2 top-4 hidden h-24 w-24 items-center justify-center rounded-full border border-ink/25 bg-base/80 text-center backdrop-blur md:flex">
                <span className="text-[9px] font-semibold uppercase leading-tight tracking-[0.18em]">Drop<br />0<br /><span className="text-detail">Chartres</span></span>
              </div>
              <p className="absolute -right-7 bottom-24 hidden text-[9px] uppercase tracking-[0.3em] text-muted [writing-mode:vertical-rl] lg:block">48.8566° N · 2.3522° E</p>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
            {[
              ["03", "Pièces du drop"],
              ["01", "Série limitée"],
              ["100%", "À la commande"],
            ].map(([n, l]) => (
              <div key={l} className="px-4 py-5 first:pl-0">
                <p className="font-display text-2xl md:text-3xl">{n}</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted md:text-[10px]">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee className="bg-base" />

      {/* ---------------- DROP ---------------- */}
      <section id="drop-0" className="wrap py-16 md:py-24">
        <SectionHead index="01" title="Le Drop 0" href="/shop" />
        <div className="mt-8 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <h2 className="text-5xl leading-[0.88] md:text-7xl">
            Trois pièces.
            <br />
            <span className="serif normal-case text-detail">Zéro compromis.</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted md:justify-self-end">
            Le tee, le hoodie zippé et le sac du Drop 0. Même langage : un repère discret, un tracé de terrain, rien de plus.
          </p>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} index={i} priority={i === 0} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ---------------- MANIFESTO ---------------- */}
      <section className="relative overflow-hidden bg-ink text-base">
        <CourtLines className="pointer-events-none absolute -bottom-40 -left-40 w-[720px] text-base/[0.08]" flip />
        <div className="wrap relative py-16 md:py-24">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base/25 pt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-base/60">
            <span>02 / La maison</span>
            <span>Horizon Hoops · Chartres</span>
          </div>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
            <div>
              <h2 className="text-[15vw] leading-[0.78] lg:text-[7.6vw]">
                Pas du merch.
                <br />
                <span className="text-detail">Une maison.</span>
              </h2>
              <p className="serif mt-8 max-w-xl text-3xl leading-[1.05] text-base/80 md:text-4xl">
                « Le basket ne t&apos;apprend pas à gagner. Il t&apos;apprend à revenir. »
              </p>
            </div>
            <div className="flex flex-col justify-end">
              <ul className="space-y-6">
                {VALUES.map((v) => (
                  <li key={v.n} className="border-t border-base/20 pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl">{v.t}</h3>
                      <span className="num text-base/50">{v.n}</span>
                    </div>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-base/60">{v.d}</p>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="link-line mt-8 text-base">Lire l&apos;histoire <span aria-hidden>→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="wrap py-16 md:py-24">
        <SectionHead index="03" title="Du terrain au vêtement" />
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden bg-white">
              <Image src="/products/tee-black-2.webp" alt="T-shirt Rise Above porté" fill sizes="(min-width:768px) 45vw, 100vw" className="object-contain p-6" />
            </div>
            <div className="relative aspect-square overflow-hidden bg-white">
              <Image src="/products/hoodie-black-2.webp" alt="Détail du hoodie Beyond the Court" fill sizes="(min-width:768px) 22vw, 50vw" className="object-contain p-4" />
            </div>
            <div className="relative aspect-square overflow-hidden bg-white">
              <Image src="/products/tote-black-1.webp" alt="Sac Carry the Game" fill sizes="(min-width:768px) 22vw, 50vw" className="object-contain p-4" />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="serif text-3xl leading-[1.05] text-detail md:text-4xl">Dessiné à Chartres.<br />Imprimé à la demande.</p>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Chaque pièce part d&apos;un dessin simple : un cercle, une ligne d&apos;horizon, un arc de terrain. On imprime seulement ce qui est acheté, en Europe, sur des textiles choisis pour tenir dans le temps.
            </p>
            <ol className="mt-8 space-y-4">
              {[
                ["01", "Le dessin", "Un motif, une intention. Rien de décoratif pour rien."],
                ["02", "La pièce", "Textile épais, coupe unisexe, finitions propres."],
                ["03", "L'impression", "À la commande, en Europe. Zéro stock, zéro gaspillage."],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-4 border-t border-line pt-3">
                  <span className="num text-detail">{n}</span>
                  <div><p className="text-sm font-semibold">{t}</p><p className="text-xs text-muted">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Lookbook />

      {/* ---------------- TRUST ---------------- */}
      <section className="border-y border-line" aria-label="Nos engagements">
        <div className="wrap grid grid-cols-2 md:grid-cols-4">
          {TRUST.map(({ Icon, t, d }, i) => (
            <div key={t} className={`flex items-start gap-3 py-7 ${i % 2 === 1 ? "border-l border-line pl-5" : ""} md:border-l md:pl-6 md:first:border-l-0 md:first:pl-0`}>
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-detail" aria-hidden />
              <div><p className="text-xs font-semibold md:text-sm">{t}</p><p className="mt-0.5 text-[11px] text-muted">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHead index="05" title="Questions" />
          <p className="serif mt-6 max-w-xs text-2xl leading-tight text-muted">Tout ce qu&apos;il faut savoir avant de porter le drop.</p>
        </div>
        <Faq items={FAQ} />
      </section>

      {/* ---------------- NEWSLETTER ---------------- */}
      <section className="border-t border-line">
        <div className="wrap grid items-end gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Le signal</p>
            <h2 className="mt-4 text-[16vw] leading-[0.8] sm:text-[12vw] lg:text-[7vw]">
              Prochain
              <br />
              <span className="serif normal-case text-detail">drop ?</span>
            </h2>
          </div>
          <div className="lg:pb-3">
            <p className="mb-6 max-w-md text-sm text-muted">Un email quand ça sort. Rien d&apos;autre. Pas de spam, pas de rappel tous les trois jours.</p>
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}
