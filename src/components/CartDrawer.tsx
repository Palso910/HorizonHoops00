"use client";
import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { cartSubtotal, useCart } from "@/lib/cart";
import { SHIPPING } from "@/lib/site";
import { getSupabase } from "@/lib/supabase/client";
import { eur } from "@/lib/utils";

export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const subtotal = cartSubtotal(lines);
  const missing = SHIPPING.freeFromCents - subtotal;

  async function checkout() {
    setLoading(true);
    setError("");
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      const sb = getSupabase();
      const token = sb ? (await sb.auth.getSession()).data.session?.access_token : undefined;
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch("/api/checkout", { method: "POST", headers, body: JSON.stringify({ items: lines.map((l) => ({ sku: l.sku, qty: l.qty })) }) });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error ?? "Erreur de paiement.");
      window.location.href = json.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur de paiement.");
      setLoading(false);
    }
  }

  return (
    <Drawer open={open} onOpenChange={setOpen} title="Panier">
      {lines.length === 0 ? (
        <div className="flex h-full flex-col items-start justify-center gap-5">
          <p className="font-display text-3xl uppercase">Ton panier est vide.</p>
          <Button asChild onClick={() => setOpen(false)}><Link href="/shop">Voir le shop</Link></Button>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          <ul className="flex-1 divide-y divide-line">
            {lines.map((l) => (
              <li key={l.sku} className="flex gap-4 py-4">
                <Link href={`/product/${l.slug}`} onClick={() => setOpen(false)} className="relative h-24 w-20 shrink-0 overflow-hidden bg-white">
                  <Image src={l.image} alt={l.name} fill sizes="80px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{l.name}</p>
                      <p className="text-xs text-muted">{l.color} · {l.size === "UNI" ? "Taille unique" : l.size}</p>
                    </div>
                    <button onClick={() => remove(l.sku)} aria-label={`Retirer ${l.name}`} className="h-8 w-8 shrink-0 hover:bg-ink/5"><X className="mx-auto h-4 w-4" /></button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-line">
                      <button aria-label="Moins" className="h-8 w-8 hover:bg-ink/5" onClick={() => (l.qty > 1 ? setQty(l.sku, l.qty - 1) : remove(l.sku))}><Minus className="mx-auto h-3.5 w-3.5" /></button>
                      <span className="w-8 text-center text-sm" aria-live="polite">{l.qty}</span>
                      <button aria-label="Plus" className="h-8 w-8 hover:bg-ink/5" onClick={() => setQty(l.sku, l.qty + 1)}><Plus className="mx-auto h-3.5 w-3.5" /></button>
                    </div>
                    <p className="text-sm font-semibold">{eur(l.priceCents * l.qty)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="space-y-3 border-t border-line pt-5">
            <div className="flex justify-between text-sm"><span>Sous-total</span><span className="font-semibold">{eur(subtotal)}</span></div>
            <p className="text-xs text-muted">
              {missing > 0 ? `Livraison ${eur(SHIPPING.standardCents)} · offerte dès ${eur(SHIPPING.freeFromCents)} (encore ${eur(missing)}).` : "Livraison offerte."} Codes promo à l&apos;étape suivante.
            </p>
            {error && <p role="alert" className="text-xs text-danger">{error}</p>}
            <Button className="w-full" size="lg" onClick={checkout} disabled={loading}>{loading ? "Redirection…" : "Payer"}</Button>
            <p className="text-center text-[11px] text-muted">Paiement sécurisé par Stripe. Achat sans compte possible.</p>
          </div>
        </div>
      )}
    </Drawer>
  );
}
