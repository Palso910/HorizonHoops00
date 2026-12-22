"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export const analyticsAllowed = () => {
  try { return localStorage.getItem("hh-consent") === "all"; } catch { return false; }
};

/** Bandeau non bloquant. Aucun traceur n'est chargé avant un « Accepter » explicite. */
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { setShow(!localStorage.getItem("hh-consent")); } catch { setShow(false); }
  }, []);
  if (!show) return null;
  const choose = (v: "all" | "essential") => {
    try { localStorage.setItem("hh-consent", v); } catch {}
    setShow(false);
  };
  return (
    <div role="dialog" aria-label="Cookies" className="fixed bottom-4 left-4 right-4 z-40 max-w-sm border border-line bg-card p-5 shadow-xl md:right-auto">
      <p className="text-sm">
        Cookies essentiels uniquement par défaut (panier, thème). La mesure d&apos;audience anonyme n&apos;est activée que si tu l&apos;acceptes.{" "}
        <Link href="/legal/cookies" className="underline underline-offset-4">En savoir plus</Link>
      </p>
      <div className="mt-4 flex gap-3">
        <Button size="md" className="h-10 px-5" onClick={() => choose("all")}>Accepter</Button>
        <Button size="md" variant="outline" className="h-10 px-5" onClick={() => choose("essential")}>Refuser</Button>
      </div>
    </div>
  );
}
