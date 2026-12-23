"use client";
import { PackageSearch } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn, eur } from "@/lib/utils";

interface Tracked {
  public_ref: string;
  status: string;
  status_label: string;
  tracking_url: string | null;
  created_at: string;
  amount_total: number;
  order_items: { name: string; quantity: number }[];
}

const STEPS = [
  ["paid", "Payée"],
  ["in_production", "En production"],
  ["shipped", "Expédiée"],
  ["delivered", "Livrée"],
] as const;

export function TrackForm() {
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<Tracked | null>(null);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);
    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref, email }),
      });
      const json = (await res.json()) as { order?: Tracked; error?: string };
      if (!res.ok || !json.order) throw new Error(json.error ?? "Suivi indisponible.");
      setOrder(json.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Suivi indisponible.");
    } finally {
      setLoading(false);
    }
  }

  const stepIndex = order ? STEPS.findIndex(([id]) => id === order.status) : -1;

  return (
    <div>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label htmlFor="track-ref" className="eyebrow">Numéro de commande</label>
          <input id="track-ref" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="Ex. A1B2C3D4" required className="field mt-2" autoComplete="off" />
        </div>
        <div>
          <label htmlFor="track-email" className="eyebrow">Email de commande</label>
          <input id="track-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ton@email.fr" required className="field mt-2" autoComplete="email" />
        </div>
        <Button type="submit" size="lg" disabled={loading}>{loading ? "Recherche…" : "Suivre"}</Button>
      </form>

      {error && <p role="alert" className="mt-6 border border-danger/40 p-4 text-sm text-danger">{error}</p>}

      {order && (
        <div className="mt-10 border border-ink/20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-5">
            <div>
              <p className="eyebrow">Commande #{order.public_ref.toUpperCase()}</p>
              <p className="mt-1 text-sm text-muted">Passée le {new Date(order.created_at).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}</p>
            </div>
            <div className="text-right">
              <p className="eyebrow">Statut</p>
              <p className="mt-1 font-display text-2xl uppercase leading-none text-detail">{order.status_label}</p>
            </div>
          </div>

          <div className="p-5">
            <ol className="grid grid-cols-4 gap-2">
              {STEPS.map(([id, label], i) => {
                const done = stepIndex >= i;
                return (
                  <li key={id} className="flex flex-col gap-2">
                    <span className={cn("h-1 w-full", done ? "bg-detail" : "bg-ink/15")} />
                    <span className={cn("text-[9px] font-semibold uppercase tracking-[0.14em]", done ? "text-ink" : "text-muted/60")}>{label}</span>
                  </li>
                );
              })}
            </ol>

            <ul className="mt-8 divide-y divide-line border-t border-line">
              {order.order_items?.map((i, k) => (
                <li key={k} className="flex justify-between gap-4 py-3 text-sm"><span>{i.quantity} × {i.name}</span></li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-line pt-4 text-sm font-semibold"><span>Total</span><span>{eur(order.amount_total)}</span></div>

            {order.tracking_url ? (
              <a href={order.tracking_url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block bg-ink px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-base hover:bg-detail hover:text-white">
                Suivre mon colis →
              </a>
            ) : (
              <p className="mt-6 flex items-center gap-2 text-xs text-muted"><PackageSearch className="h-4 w-4" /> Le lien de suivi apparaîtra ici dès l&apos;expédition.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
