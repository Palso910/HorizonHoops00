import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductView } from "@/components/ProductView";
import { SectionHead } from "@/components/SectionHead";
import { getProduct, PRODUCTS } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return {};
  const image = p.colors[0].images[0];
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: `${p.name} — ${SITE.name}`, description: p.description, images: [{ url: image }], type: "website" },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.slug !== p.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.colors.flatMap((c) => c.images).map((i) => `${SITE.url}${i}`),
    brand: { "@type": "Brand", name: SITE.name },
    offers: { "@type": "Offer", priceCurrency: "EUR", price: (p.priceCents / 100).toFixed(2), availability: "https://schema.org/InStock", url: `${SITE.url}/product/${p.slug}` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductView product={p} />

      <section className="wrap border-t border-line py-14 md:py-20">
        <SectionHead index="04" title="Compléter le drop" href="/shop" label="Tout le Drop 0" />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((x, i) => (
            <ProductCard key={x.slug} product={x} index={i} />
          ))}
          <Link
            href="/shop"
            className="group flex aspect-[4/5] flex-col justify-between border border-ink/15 p-6 transition-colors hover:border-ink md:p-8"
          >
            <span className="eyebrow">Drop 0 · 03 pièces</span>
            <span className="display text-5xl leading-[0.85] md:text-6xl">
              Tout
              <br />
              voir.
            </span>
            <span className="link-line">Shop <span aria-hidden>→</span></span>
          </Link>
        </div>
      </section>
    </>
  );
}
