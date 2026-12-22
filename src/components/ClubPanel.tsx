"use client";
import { useEffect, useState } from "react";
import { Check, Lock } from "lucide-react";
import { Mark } from "@/components/Mark";
import {
  applyCursor, applyTexture, BADGES, badgeForOrders, CURSORS, nextBadge, packsForPurchases, TEXTURE_PACKS,
  type CursorId, type TexturePackId,
} from "@/lib/club";
import { getSupabase } from "@/lib/supabase/client";
import { useClub } from "@/lib/club-store";
import { cn } from "@/lib/utils";

interface OrderRow { order_items: { sku: string }[] }

const slugFromSku = (sku: string): string =>
  sku.startsWith("HH-TEE") ? "rise-above-tee" : sku.startsWith("HH-HOD") ? "beyond-the-court-hoodie" : sku.startsWith("HH-BAG") ? "carry-the-game-tote" : "";

export function ClubPanel() {
  const [orders, setOrders] = useState<OrderRow[] | null>(null);
  const [active, setActive] = useState<TexturePackId>("noir-minuit");
  const [cursor, setCursor] = useState<CursorId>("neon");

  useEffect(() => {
    try {
      const t = localStorage.getItem("hh-texture") as TexturePackId | null; if (t) setActive(t);
      const c = localStorage.getItem("hh-cursor") as CursorId | null; if (c) setCursor(c);
    } catch {}
    void getSupabase()?.from("orders").select("order_items(sku)").order("created_at", { ascending: false })
      .then(({ data }) => {
        const rows = (data as OrderRow[] | null) ?? [];
        setOrders(rows);
        useClub.getState().grant("account");
        if (rows.length > 0) useClub.getState().grant("order");
        const slugs = rows.flatMap((o) => o.order_items.map((i) => slugFromSku(i.sku)));
        const fullDrop: string[] = ["rise-above-tee", "beyond-the-court-hoodie", "carry-the-game-tote"];
        if (fullDrop.every((s) => slugs.includes(s))) useClub.getState().grant("fullDrop");
      });
  }, []);

  if (!orders) return <p className="text-sm text-muted">Chargement du club…</p>;

  const count = orders.length;
  const purchases = [...new Set(orders.flatMap((o) => o.order_items.map((i) => slugFromSku(i.sku))).filter(Boolean))];
  const unlocked = packsForPurchases(purchases);
  const badge = badgeForOrders(count);
  const next = nextBadge(count);
  const progress = next ? Math.min(1, count / next.min) : 1;

  return (
    <div className="space-y-14">
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
        <div className="border border-ink/20 p-6 md:p-8">
          <p className="eyebrow">Ton statut</p>
          <div className="mt-6 flex items-center gap-5">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-ink/25">
              <Mark className="h-12 w-12" />
              <span className="absolute -bottom-2 bg-base px-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-detail">{badge.tier}</span>
            </div>
            <div>
              <p className="font-display text-3xl uppercase leading-none">{badge.name}</p>
              <p className="mt-2 text-xs text-muted">{badge.desc}</p>
            </div>
          </div>
          <div className="mt-8">
            <div className="flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              <span>{count} commande{count > 1 ? "s" : ""}</span>
              <span>{next ? `${next.min} pour ${next.name}` : "Niveau max"}</span>
            </div>
            <div className="mt-2 h-1 w-full bg-ink/10">
              <div className="h-full bg-detail transition-all duration-700" style={{ width: `${progress * 100}%` }} />
            </div>
            {next && <p className="mt-3 text-xs text-muted">Prochain palier : {next.desc}</p>}
          </div>
          <ul className="mt-8 space-y-2 border-t border-line pt-5">
            {BADGES.map((b) => (
              <li key={b.id} className={cn("flex items-center justify-between text-xs", count >= b.min ? "text-ink" : "text-muted/60")}>
                <span className="flex items-center gap-2">
                  <span className={cn("h-1.5 w-1.5 rounded-full", count >= b.min ? "bg-detail" : "bg-ink/20")} />
                  {b.name} <span className="text-[9px] uppercase tracking-[0.18em]">{b.tier}</span>
                </span>
                <span>{b.min}+</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Packs de texture</p>
          <p className="mt-3 max-w-md text-sm text-muted">
            Chaque pièce achetée débloque un pack. Le fond du site change, ton statut reste. Les packs sont liés à tes commandes, pas à ton appareil.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {TEXTURE_PACKS.map((p) => {
              const open = unlocked.includes(p.id);
              return (
                <li key={p.id} className={cn("flex flex-col border p-4", active === p.id ? "border-ink" : "border-line")}>
                  <div className="flex items-center justify-between">
                    <span className="flex -space-x-1.5" aria-hidden>
                      {p.swatch.map((c) => <span key={c} className="h-4 w-4 rounded-full border border-ink/20" style={{ background: c }} />)}
                    </span>
                    {open ? <Check className="h-4 w-4 text-detail" aria-label="Débloqué" /> : <Lock className="h-4 w-4 text-muted" aria-label="Verrouillé" />}
                  </div>
                  <p className="mt-3 font-display text-xl uppercase leading-none">{p.name}</p>
                  <p className="mt-1 text-[11px] text-muted">{p.hint}</p>
                  <div className="mt-4 flex items-end justify-between gap-2">
                    <span className="text-[9px] uppercase tracking-[0.16em] text-muted">{open ? "Débloqué" : p.unlock}</span>
                    <button
                      disabled={!open}
                      onClick={() => { applyTexture(p.id); setActive(p.id); }}
                      className={cn("px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors", open ? "bg-ink text-base hover:bg-detail hover:text-white" : "cursor-not-allowed border border-line text-muted")}
                    >
                      {active === p.id ? "Actif" : open ? "Appliquer" : "Verrouillé"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div>
        <p className="eyebrow">Curseurs</p>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted">Le curseur suit ton niveau. Survole une option pour l&apos;aperçu, clique pour l&apos;appliquer.</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {CURSORS.map((c) => {
            const open = !c.requires || unlocked.includes(c.requires);
            return (
              <button
                key={c.id}
                disabled={!open}
                onClick={() => { applyCursor(c.id); setCursor(c.id); }}
                style={{ cursor: open ? `url("${c.file}") 4 2, pointer` : "not-allowed" }}
                className={cn("flex flex-col items-start gap-1 border p-4 text-left transition-colors", cursor === c.id ? "border-ink" : "border-line", open ? "hover:border-detail" : "opacity-50")}
              >
                <span className="font-display text-xl uppercase leading-none">{c.name}</span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">{open ? (cursor === c.id ? "Actif" : "Appliquer") : c.unlock}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="max-w-2xl text-xs leading-relaxed text-muted">
        Le club est encore jeune : les badges se débloquent avec les commandes, les packs avec les pièces du Drop 0. Les récompenses communautaires (accès anticipé, design personnalisé, pièces uniques) arrivent avec les prochains drops.
      </p>
    </div>
  );
}
