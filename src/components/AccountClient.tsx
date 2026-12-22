"use client";
import type { Session } from "@supabase/supabase-js";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AuthForm } from "@/components/AuthForm";
import { ClubPanel } from "@/components/ClubPanel";
import { ThemePanel } from "@/components/ThemePanel";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/lib/catalog";
import { getSupabase } from "@/lib/supabase/client";
import { cn, eur } from "@/lib/utils";

type Tab = "orders" | "club" | "profile" | "addresses" | "wishlist" | "prefs" | "data";
const TABS: { id: Tab; label: string }[] = [
  { id: "orders", label: "Commandes" }, { id: "club", label: "Horizon Club" }, { id: "profile", label: "Profil" }, { id: "addresses", label: "Adresses" },
  { id: "wishlist", label: "Favoris" }, { id: "prefs", label: "Apparence" }, { id: "data", label: "Données" },
];
const STATUS: Record<string, string> = { paid: "Payée", in_production: "En production", shipped: "Expédiée", delivered: "Livrée", canceled: "Annulée", failed: "À vérifier" };
const input = "h-11 w-full border-b border-ink/40 bg-transparent px-1 text-sm focus:border-ink focus:outline-none";

interface Order { id: string; created_at: string; status: string; amount_total: number; tracking_url: string | null; order_items: { name: string; color: string | null; size: string | null; quantity: number }[] }
interface Address { id: string; label: string | null; full_name: string; line1: string; line2: string | null; postal_code: string; city: string; country: string; phone: string | null }

export function AccountClient() {
  const sb = getSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("orders");

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    void sb.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [sb]);

  if (!ready) return <div className="wrap py-20 text-sm text-muted">Chargement…</div>;
  if (!sb || !session) return <div className="wrap py-12 md:py-20"><p className="eyebrow">Compte</p><h1 className="mb-10 mt-3 text-6xl md:text-8xl">Mon compte</h1><AuthForm /></div>;

  return (
    <div className="wrap py-12 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">{session.user.email}</p><h1 className="mt-3 text-6xl md:text-8xl">Mon compte</h1></div>
        <Button variant="outline" onClick={() => void sb.auth.signOut()}>Se déconnecter</Button>
      </div>
      <div role="tablist" aria-label="Sections du compte" className="mt-10 flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={cn("shrink-0 px-4 py-3 text-[12px] font-semibold uppercase tracking-wider2", tab === t.id ? "border-b-2 border-ink" : "text-muted hover:text-ink")}>{t.label}</button>
        ))}
      </div>
      <div role="tabpanel" className="py-10">
        {tab === "orders" && <Orders />}
        {tab === "club" && <ClubPanel />}
        {tab === "profile" && <Profile session={session} />}
        {tab === "addresses" && <Addresses session={session} />}
        {tab === "wishlist" && <Wishlist />}
        {tab === "prefs" && <div className="max-w-md"><ThemePanel /><p className="mt-6 text-xs text-muted">Tes choix sont enregistrés sur ton compte et appliqués sur tous tes appareils.</p></div>}
        {tab === "data" && <DataTab session={session} />}
      </div>
    </div>
  );
}

function Orders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => {
    void getSupabase()?.from("orders").select("id,created_at,status,amount_total,tracking_url,order_items(name,color,size,quantity)").order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data as Order[] | null) ?? []));
  }, []);
  if (!orders) return <p className="text-sm text-muted">Chargement…</p>;
  if (!orders.length) return <div><p className="text-muted">Aucune commande pour l&apos;instant.</p><Button asChild className="mt-5"><Link href="/shop">Voir le shop</Link></Button></div>;
  return (
    <ul className="space-y-4">
      {orders.map((o) => (
        <li key={o.id} className="border border-line p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">Commande du {new Date(o.created_at).toLocaleDateString("fr-FR")} · <span className="font-semibold">{eur(o.amount_total)}</span></p>
            <span className="border border-ink/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider2">{STATUS[o.status] ?? o.status}</span>
          </div>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {o.order_items.map((i, k) => <li key={k}>{i.quantity} × {i.name} — {i.color} {i.size && i.size !== "UNI" ? `· ${i.size}` : ""}</li>)}
          </ul>
          {o.tracking_url && <a href={o.tracking_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-link underline underline-offset-4">Suivre mon colis</a>}
        </li>
      ))}
    </ul>
  );
}

function Profile({ session }: { session: Session }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    void getSupabase()?.from("profiles").select("full_name,phone").eq("id", session.user.id).maybeSingle().then(({ data }) => { setName(data?.full_name ?? ""); setPhone(data?.phone ?? ""); });
  }, [session.user.id]);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const { error } = (await getSupabase()?.from("profiles").upsert({ id: session.user.id, full_name: name, phone, updated_at: new Date().toISOString() })) ?? {};
    setMsg(error ? "Erreur d'enregistrement." : "Profil enregistré.");
  }
  return (
    <form onSubmit={save} className="max-w-md space-y-4">
      <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom complet" aria-label="Nom complet" autoComplete="name" />
      <input className={input} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Téléphone" aria-label="Téléphone" autoComplete="tel" />
      <p className="text-xs text-muted">Email : {session.user.email}</p>
      {msg && <p role="status" className="text-sm">{msg}</p>}
      <Button type="submit">Enregistrer</Button>
    </form>
  );
}

function Addresses({ session }: { session: Session }) {
  const [list, setList] = useState<Address[]>([]);
  const [f, setF] = useState({ label: "", full_name: "", line1: "", line2: "", postal_code: "", city: "", country: "FR", phone: "" });
  const load = useCallback(async () => {
    const { data } = (await getSupabase()?.from("addresses").select("*").order("created_at")) ?? { data: [] };
    setList((data as Address[]) ?? []);
  }, []);
  useEffect(() => { void load(); }, [load]);
  async function add(e: React.FormEvent) {
    e.preventDefault();
    await getSupabase()?.from("addresses").insert({ ...f, line2: f.line2 || null, phone: f.phone || null, label: f.label || null, user_id: session.user.id });
    setF({ label: "", full_name: "", line1: "", line2: "", postal_code: "", city: "", country: "FR", phone: "" });
    void load();
  }
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="grid gap-12 md:grid-cols-2">
      <ul className="space-y-3">
        {list.length === 0 && <li className="text-sm text-muted">Aucune adresse enregistrée.</li>}
        {list.map((a) => (
          <li key={a.id} className="flex justify-between gap-4 border border-line p-4 text-sm">
            <div><p className="font-semibold">{a.label || a.full_name}</p><p className="text-muted">{a.full_name}<br />{a.line1}{a.line2 ? `, ${a.line2}` : ""}<br />{a.postal_code} {a.city}, {a.country}</p></div>
            <button className="self-start text-xs underline underline-offset-4" onClick={async () => { await getSupabase()?.from("addresses").delete().eq("id", a.id); void load(); }}>Supprimer</button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="space-y-3">
        <p className="eyebrow">Nouvelle adresse</p>
        <input className={input} placeholder="Nom de l'adresse (Maison…)" aria-label="Nom de l'adresse" value={f.label} onChange={set("label")} />
        <input className={input} required placeholder="Nom complet" aria-label="Nom complet" value={f.full_name} onChange={set("full_name")} autoComplete="name" />
        <input className={input} required placeholder="Adresse" aria-label="Adresse" value={f.line1} onChange={set("line1")} autoComplete="address-line1" />
        <input className={input} placeholder="Complément" aria-label="Complément" value={f.line2} onChange={set("line2")} autoComplete="address-line2" />
        <div className="grid grid-cols-2 gap-3">
          <input className={input} required placeholder="Code postal" aria-label="Code postal" value={f.postal_code} onChange={set("postal_code")} autoComplete="postal-code" />
          <input className={input} required placeholder="Ville" aria-label="Ville" value={f.city} onChange={set("city")} autoComplete="address-level2" />
        </div>
        <input className={input} required maxLength={2} placeholder="Pays (FR)" aria-label="Pays" value={f.country} onChange={(e) => setF({ ...f, country: e.target.value.toUpperCase() })} />
        <input className={input} placeholder="Téléphone" aria-label="Téléphone" value={f.phone} onChange={set("phone")} autoComplete="tel" />
        <Button type="submit">Ajouter</Button>
      </form>
    </div>
  );
}

function Wishlist() {
  const [slugs, setSlugs] = useState<string[] | null>(null);
  useEffect(() => {
    void getSupabase()?.from("wishlist").select("product_slug").then(({ data }) => setSlugs((data ?? []).map((r) => r.product_slug as string)));
  }, []);
  if (!slugs) return <p className="text-sm text-muted">Chargement…</p>;
  const items = slugs.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p);
  if (!items.length) return <p className="text-muted">Aucun favori. Touche le cœur sur une fiche produit pour en ajouter.</p>;
  return <ul className="space-y-3">{items.map((p) => <li key={p.slug}><Link className="flex justify-between border border-line p-4 hover:border-ink" href={`/product/${p.slug}`}><span>{p.name}</span><span className="font-semibold">{eur(p.priceCents)}</span></Link></li>)}</ul>;
}

function DataTab({ session }: { session: Session }) {
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const auth = { Authorization: `Bearer ${session.access_token}` };

  async function exportData() {
    const res = await fetch("/api/account/export", { headers: auth });
    if (!res.ok) { setMsg("Export impossible."); return; }
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url; a.download = "horizon-hoops-mes-donnees.json"; a.click();
    URL.revokeObjectURL(url);
  }
  async function remove() {
    const res = await fetch("/api/account/delete", { method: "POST", headers: { ...auth, "Content-Type": "application/json" }, body: JSON.stringify({ confirm }) });
    if (res.ok) { await getSupabase()?.auth.signOut(); window.location.href = "/"; } else setMsg("Suppression impossible. Vérifie la confirmation.");
  }
  return (
    <div className="max-w-xl space-y-10">
      <section>
        <h2 className="text-3xl">Exporter mes données</h2>
        <p className="mt-2 text-sm text-muted">Un fichier JSON avec ton profil, tes adresses, favoris, préférences et commandes.</p>
        <Button className="mt-4" variant="outline" onClick={exportData}>Télécharger</Button>
      </section>
      <section>
        <h2 className="text-3xl">Supprimer mon compte</h2>
        <p className="mt-2 text-sm text-muted">Définitif. Ton profil, tes adresses, favoris et préférences sont effacés. Tes commandes passées sont conservées sans lien avec ton compte (obligation comptable).</p>
        <input className={`${input} mt-4`} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder='Tape SUPPRIMER pour confirmer' aria-label="Confirmation" />
        <Button className="mt-4" disabled={confirm !== "SUPPRIMER"} onClick={remove}>Supprimer définitivement</Button>
      </section>
      {msg && <p role="alert" className="text-sm text-danger">{msg}</p>}
    </div>
  );
}
