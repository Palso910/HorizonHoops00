"use client";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { useClub } from "@/lib/club-store";
import { cn } from "@/lib/utils";

const KEY = "hh-wishlist";
const read = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]; } catch { return []; } };

/** Favoris : localStorage pour les visiteurs, synchronisés avec Supabase pour les connectés. */
export function WishlistButton({ slug, className }: { slug: string; className?: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(read().includes(slug));
    const sb = getSupabase();
    if (!sb) return;
    void sb.from("wishlist").select("product_slug").eq("product_slug", slug).maybeSingle().then(({ data }) => { if (data) setOn(true); });
  }, [slug]);

  async function toggle() {
    const next = !on;
    setOn(next);
    if (next) useClub.getState().grant("wishlist");
    const list = read().filter((s) => s !== slug);
    try { localStorage.setItem(KEY, JSON.stringify(next ? [...list, slug] : list)); } catch {}
    const sb = getSupabase();
    const uid = sb ? (await sb.auth.getSession()).data.session?.user.id : undefined;
    if (!sb || !uid) return;
    if (next) await sb.from("wishlist").upsert({ user_id: uid, product_slug: slug });
    else await sb.from("wishlist").delete().eq("user_id", uid).eq("product_slug", slug);
  }

  return (
    <button onClick={toggle} aria-pressed={on} aria-label={on ? "Retirer des favoris" : "Ajouter aux favoris"} className={cn("flex h-12 w-12 items-center justify-center border border-line hover:border-ink", className)}>
      <Heart className={cn("h-5 w-5", on && "fill-orange stroke-orange")} />
    </button>
  );
}
