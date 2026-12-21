"use client";
import { ArrowLeft, Package, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/components/WishlistButton";
import { useCart } from "@/lib/cart";
import { variantSku, type Product, type Size } from "@/lib/catalog";
import { SHIPPING } from "@/lib/site";
import { cn, eur } from "@/lib/utils";

const BENEFITS = [
  { Icon: Truck, t: "Livraison Europe", d: `Offerte dès ${eur(SHIPPING.freeFromCents)}` },
  { Icon: RefreshCcw, t: "Retours 14 jours", d: "Après réception" },
  { Icon: ShieldCheck, t: "Paiement sécurisé", d: "Stripe · sans compte" },
  { Icon: Package, t: "Fait à la commande", d: "Zéro surproduction" },
];

export function ProductView({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [colorId, setColorId] = useState(product.colors[0].id);
  const [size, setSize] = useState<Size | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [shot, setShot] = useState(0);
  const [hint, setHint] = useState(false);
  const color = product.colors.find((c) => c.id === colorId)!;
  const image = color.images[Math.min(shot, color.images.length - 1)];

  function addToCart() {
    if (!size) { setHint(true); return; }
    add({ sku: variantSku(product, color, size), slug: product.slug, name: product.name, color: color.label, size, priceCents: product.priceCents, image: color.images[0] });
  }

  return (
    <div className="wrap py-6 md:py-10">
      <nav className="mb-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted" aria-label="Fil d'Ariane">
        <Link href="/" className="hover:text-ink">Accueil</Link>
        <span aria-hidden>/</span>
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span aria-hidden>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div className="space-y-3 md:sticky md:top-32 md:self-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-white">
            <Image key={image} src={image} alt={`${product.name} — ${color.label}`} fill priority sizes="(min-width:768px) 55vw, 100vw" className="object-contain p-6 md:p-10" />
            <span className="tag absolute left-4 top-4 border-ink/15 bg-base/90 text-ink backdrop-blur">Drop 0</span>
          </div>
          {color.images.length > 1 && (
            <ul className="grid grid-cols-4 gap-3">
              {color.images.map((src, i) => (
                <li key={src}>
                  <button onClick={() => setShot(i)} aria-label={`Vue ${i + 1}`} aria-current={i === shot}
                    className={cn("relative block aspect-square w-full overflow-hidden bg-white ring-offset-2 ring-offset-base", i === shot && "ring-2 ring-ink")}>
                    <Image src={src} alt="" fill sizes="120px" className="object-contain p-2" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="eyebrow">Drop 0 · Rise Above — Vol. 01</p>
          <h1 className="mt-3 text-5xl leading-[0.92] md:text-6xl">{product.name}</h1>
          <p className="serif mt-3 text-2xl text-detail">{product.tagline}</p>
          <p className="mt-5 text-2xl font-semibold">{eur(product.priceCents)}</p>
          <p className="mt-5 max-w-prose text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-8">
            <p className="eyebrow mb-3">Couleur — <span className="text-ink">{color.label}</span></p>
            <div className="flex gap-3" role="radiogroup" aria-label="Couleur">
              {product.colors.map((c) => (
                <button key={c.id} role="radio" aria-checked={c.id === colorId} aria-label={c.label} onClick={() => { setColorId(c.id); setShot(0); }}
                  className={cn("h-10 w-10 rounded-full border border-ink/30 ring-offset-2 ring-offset-base", c.id === colorId && "ring-2 ring-ink")} style={{ background: c.hex }} />
              ))}
            </div>
          </div>

          {product.sizes.length > 1 && (
            <div className="mt-6">
              <div className="mb-3 flex items-baseline justify-between">
                <p className="eyebrow">Taille</p>
                <span className="text-[11px] text-muted">Guide des tailles plus bas</span>
              </div>
              <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Taille">
                {product.sizes.map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} onClick={() => { setSize(s); setHint(false); }}
                    className={cn("h-12 border text-sm font-semibold transition-colors", size === s ? "border-ink bg-ink text-base" : "border-line hover:border-ink")}>{s}</button>
                ))}
              </div>
              {hint && <p role="alert" className="mt-2 text-xs text-danger">Choisis ta taille.</p>}
            </div>
          )}

          <div className="fixed inset-x-0 bottom-0 z-20 flex gap-3 border-t border-line bg-base/95 p-3 backdrop-blur md:static md:mt-8 md:border-0 md:bg-transparent md:p-0">
            <Button size="lg" className="flex-1" onClick={addToCart}>Ajouter au panier — {eur(product.priceCents)}</Button>
            <WishlistButton slug={product.slug} className="h-14 w-14" />
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-5">
            {BENEFITS.map(({ Icon, t, d }) => (
              <li key={t} className="flex gap-2.5">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-detail" aria-hidden />
                <div><p className="text-xs font-semibold">{t}</p><p className="text-[11px] text-muted">{d}</p></div>
              </li>
            ))}
          </ul>

          <ul className="mt-6 space-y-2 text-sm">
            {product.details.map((d) => (
              <li key={d} className="flex gap-3"><span className="mt-2 h-1 w-3 shrink-0 bg-detail" aria-hidden />{d}</li>
            ))}
          </ul>

          <Accordion type="single" collapsible className="mt-8 border-t border-line">
            <AccordionItem value="size">
              <AccordionTrigger>Guide des tailles</AccordionTrigger>
              <AccordionContent>
                {product.sizeGuide ? (
                  <table className="w-full text-left text-sm">
                    <thead><tr>{product.sizeGuide.head.map((h) => <th key={h} className="pb-2 font-semibold text-ink">{h}{h !== "Taille" ? ` (${product.sizeGuide!.unit})` : ""}</th>)}</tr></thead>
                    <tbody>{product.sizeGuide.rows.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className="py-2">{c}</td>)}</tr>)}</tbody>
                  </table>
                ) : (
                  <p>{product.sizeNote ?? "Taille unique."}</p>
                )}
                {product.sizeGuide && <p className="mt-3 text-xs">Mesures à plat, à ±2 cm. Entre deux tailles, prends la plus grande pour un rendu ample.</p>}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="material">
              <AccordionTrigger>Matière &amp; entretien</AccordionTrigger>
              <AccordionContent>
                <p>{product.material}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5">{product.care.map((c) => <li key={c}>{c}</li>)}</ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger>Livraison &amp; retours</AccordionTrigger>
              <AccordionContent>
                <p>Chaque pièce est imprimée à la demande, juste après ta commande : pas de surproduction. Compte 2 à 7 jours ouvrés de fabrication, puis 3 à 6 jours de livraison en Europe (estimation).</p>
                <p className="mt-3">Livraison {eur(SHIPPING.standardCents)}, offerte dès {eur(SHIPPING.freeFromCents)}. Retours possibles sous 14 jours après réception (voir les <a href="/legal/cgv" className="underline underline-offset-4">CGV</a>).</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Link href="/shop" className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Retour au shop
          </Link>
        </div>
      </div>
    </div>
  );
}
