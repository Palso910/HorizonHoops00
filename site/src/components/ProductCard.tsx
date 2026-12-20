"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/catalog";
import { eur } from "@/lib/utils";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const first = product.colors[0].images[0];
  const second = product.colors[0].images[1] ?? first;
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-white">
          <Image src={first} alt={product.name} fill priority={priority} sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-opacity duration-500 group-hover:opacity-0" />
          <Image src={second} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-sans text-sm font-semibold normal-case tracking-normal">{product.name}</h3>
            <p className="mt-1 text-xs text-muted">{product.colors.map((c) => c.label).join(" · ")}</p>
          </div>
          <p className="text-sm font-semibold">{eur(product.priceCents)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
