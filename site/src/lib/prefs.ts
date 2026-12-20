import { getSupabase } from "@/lib/supabase/client";
import { bestForeground, channels, hexToRgb } from "@/lib/color";
import { isPalette, type Mode, type PaletteId } from "@/lib/themes";

const root = () => document.documentElement;

function flash() {
  root().classList.add("theme-transition");
  window.setTimeout(() => root().classList.remove("theme-transition"), 450);
}

export function applyPalette(id: PaletteId) {
  flash();
  root().dataset.palette = id;
  try { localStorage.setItem("hh-palette", id); } catch {}
}

export function readAccent(): { hex: string } | null {
  try {
    const raw = localStorage.getItem("hh-accent");
    return raw ? (JSON.parse(raw) as { hex: string }) : null;
  } catch {
    return null;
  }
}

/** Couleur d'accent personnalisée = couleur des boutons principaux. null = retour au thème. */
export function applyAccent(hex: string | null) {
  flash();
  const r = root();
  if (!hex) {
    r.style.removeProperty("--cta");
    r.style.removeProperty("--cta-fg");
    try { localStorage.removeItem("hh-accent"); } catch {}
    return;
  }
  const rgb = hexToRgb(hex);
  if (!rgb) return;
  const fg = hexToRgb(bestForeground(rgb))!;
  r.style.setProperty("--cta", channels(rgb));
  r.style.setProperty("--cta-fg", channels(fg));
  try { localStorage.setItem("hh-accent", JSON.stringify({ hex, rgb: channels(rgb), fg: channels(fg) })); } catch {}
}

/** Enregistre dans Supabase (user_preferences) si l'utilisateur est connecté. */
export async function savePrefs(p: { palette?: PaletteId; mode?: Mode; accent?: string | null }) {
  const sb = getSupabase();
  if (!sb) return;
  const { data } = await sb.auth.getSession();
  const uid = data.session?.user.id;
  if (!uid) return;
  await sb.from("user_preferences").upsert({ user_id: uid, ...p, updated_at: new Date().toISOString() });
}

export async function loadPrefs(): Promise<{ palette?: PaletteId; mode?: Mode; accent?: string | null } | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data: s } = await sb.auth.getSession();
  if (!s.session) return null;
  const { data } = await sb.from("user_preferences").select("palette,mode,accent").eq("user_id", s.session.user.id).maybeSingle();
  if (!data) return null;
  return { palette: isPalette(data.palette) ? data.palette : undefined, mode: data.mode as Mode, accent: data.accent as string | null };
}
