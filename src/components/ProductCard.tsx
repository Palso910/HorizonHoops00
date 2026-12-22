"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { useClub } from "@/lib/club-store";
import { variantSku, type Product, type Size } from "@/lib/catalog";
import { eur } from "@/lib/utils";

export function ProductCard({ product, priority = false, index }: { product: Product; priority?: boolean; index?: number }) {
  const first = product.colors[0].images[0];
  const second = product.colors[0].images[1] ?? first;
  const add = useCart((s) => s.add);
  const color = product.colors[0];

  function quickAdd(size: Size) {
    add({ sku: variantSku(product, color, size), slug: product.slug, name: product.name, color: color.label, size, priceCents: product.priceCents, image: color.images[0] });
    useClub.getState().grant("cart");
  }

  return (
    <motion.article whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
      <div className="group">
        <div className="relative aspect-[4/5] overflow-hidden bg-white">
          <Link href={`/product/${product.slug}`} className="absolute inset-0 z-0" aria-label={product.name}>
            <Image src={first} alt={product.name} fill priority={priority} sizes="(min-width:768px) 33vw, 100vw" className="object-contain p-5 transition-all duration-500 group-hover:opacity-0 md:p-8" />
            <Image src={second} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-contain p-5 opacity-0 transition-all duration-500 group-hover:opacity-100 md:p-8" />
          </Link>

          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-3">
            {typeof index === "number" && <span className="num bg-base px-2 py-1 text-[10px] text-ink">0{index + 1}</span>}
            <span className="tag border-ink/15 bg-base/90 text-ink backdrop-blur">Drop 0</span>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 translate-y-0 bg-ink/95 text-base backdrop-blur transition-transform duration-300 md:translate-y-full md:group-hover:translate-y-0 md:group-focus-within:translate-y-0">
            <div className="flex items-stretch gap-1 p-2">
              <span className="flex items-center px-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-base/60">Ajouter</span>
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => quickAdd(s)}
                  aria-label={`Ajouter ${product.name} en taille ${s === "UNI" ? "unique" : s}`}
                  className="h-8 flex-1 border border-base/25 text-[10px] font-semibold uppercase tracking-wider transition-colors hover:bg-base hover:text-ink focus-visible:bg-base focus-visible:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Link href={`/product/${product.slug}`} className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-sans text-sm font-semibold normal-case tracking-normal">{product.name}</h3>
            <p className="mt-1 text-xs text-muted">{product.colors.map((c) => c.label).join(" · ")}</p>
          </div>
          <p className="shrink-0 text-sm font-semibold">{eur(product.priceCents)}</p>
        </Link>
      </div>
    </motion.article>
  );
}
