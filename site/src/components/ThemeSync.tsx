"use client";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { applyAccent, applyPalette, loadPrefs } from "@/lib/prefs";
import { getSupabase } from "@/lib/supabase/client";

/** Applique les préférences enregistrées dans Supabase dès qu'un utilisateur est connecté. */
export function ThemeSync() {
  const { setTheme } = useTheme();
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    const sync = async () => {
      const p = await loadPrefs();
      if (!p) return;
      if (p.palette) applyPalette(p.palette);
      if (p.mode) setTheme(p.mode);
      if (p.accent !== undefined) applyAccent(p.accent);
    };
    void sync();
    const { data } = sb.auth.onAuthStateChange((e) => { if (e === "SIGNED_IN") void sync(); });
    return () => data.subscription.unsubscribe();
  }, [setTheme]);
  return null;
}
