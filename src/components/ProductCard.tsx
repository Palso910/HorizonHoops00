"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/catalog";
import { eur } from "@/lib/utils";

export function ProductCard({ product, priority = false, index }: { product: Product; priority?: boolean; index?: number }) {
  const first = product.colors[0].images[0];
  const second = product.colors[0].images[1] ?? first;
  return (
    <motion.article whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-white">
          <Image src={first} alt={product.name} fill priority={priority} sizes="(min-width:768px) 33vw, 100vw" className="object-contain p-5 transition-all duration-500 group-hover:opacity-0 md:p-8" />
          <Image src={second} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-contain p-5 opacity-0 transition-all duration-500 group-hover:opacity-100 md:p-8" />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            {typeof index === "number" && <span className="num bg-base px-2 py-1 text-[10px] text-ink">0{index + 1}</span>}
            <span className="tag border-ink/15 bg-base/90 text-ink backdrop-blur">Drop 0</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink py-3 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-base transition-transform duration-300 group-hover:translate-y-0">
            Voir la pièce →
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-sans text-sm font-semibold normal-case tracking-normal">{product.name}</h3>
            <p className="mt-1 text-xs text-muted">{product.colors.map((c) => c.label).join(" · ")}</p>
          </div>
          <p className="shrink-0 text-sm font-semibold">{eur(product.priceCents)}</p>
        </div>
      </Link>
    </motion.article>
  );
}
