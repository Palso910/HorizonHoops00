"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, consent, company }),
    });
    setState(res.ok ? "ok" : "error");
  }

  if (state === "ok") return <p className="text-sm">C&apos;est noté. Tu seras prévenu avant tout le monde.</p>;

  return (
    <form onSubmit={submit} className="w-full max-w-md space-y-3" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="nl-email">Adresse email</label>
        <input
          id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ton@email.fr" autoComplete="email"
          className="h-12 flex-1 border-b border-ink/40 bg-transparent px-1 text-sm placeholder:text-muted focus:border-ink focus:outline-none"
        />
        <input tabIndex={-1} autoComplete="off" aria-hidden value={company} onChange={(e) => setCompany(e.target.value)} className="hidden" name="company" />
        <Button type="submit" disabled={!consent || !email || state === "loading"}>{state === "loading" ? "…" : "Rejoindre"}</Button>
      </div>
      <label className="flex items-start gap-2 text-xs text-muted">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-[rgb(var(--cta))]" />
        J&apos;accepte de recevoir les nouveautés Horizon Hoops par email. Désinscription à tout moment (voir la page confidentialité).
      </label>
      {state === "error" && <p role="alert" className="text-xs text-danger">Inscription impossible pour le moment. Réessaie plus tard.</p>}
    </form>
  );
}
