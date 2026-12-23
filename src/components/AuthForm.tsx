"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getSupabase } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "magic" | "reset";
const TITLES: Record<Mode, string> = { signin: "Connexion", signup: "Créer un compte", magic: "Lien magique", reset: "Mot de passe oublié" };
const field = "h-12 w-full border-b border-ink/40 bg-transparent px-1 text-sm placeholder:text-muted focus:border-ink focus:outline-none";

export function AuthForm() {
  const sb = getSupabase();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  if (!sb) return <p className="text-sm text-muted">Les comptes ne sont pas encore activés sur ce site. Tu peux commander sans compte.</p>;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!sb) return;
    setBusy(true); setMsg(null);
    const origin = window.location.origin;
    let error: { message: string } | null = null;
    let ok = "";
    if (mode === "signin") ({ error } = await sb.auth.signInWithPassword({ email, password }));
    else if (mode === "signup") {
      ({ error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/account`, data: { full_name: name } } }));
      ok = "Compte créé. Vérifie ta boîte mail pour confirmer ton adresse.";
    } else if (mode === "magic") {
      if (code.trim().length === 6) {
        ({ error } = await sb.auth.verifyOtp({ email, token: code.trim(), type: "email" }));
        ok = "Code validé. Tu es connecté.";
      } else {
        ({ error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${origin}/account` } }));
        ok = "Lien et code envoyés. Ouvre le lien, ou saisis le code à 6 chiffres reçu par email.";
      }
    } else {
      ({ error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/account/reset` }));
      ok = "Si ce compte existe, un email de réinitialisation vient d'être envoyé.";
    }
    setBusy(false);
    setMsg(error ? { ok: false, text: error.message } : ok ? { ok: true, text: ok } : null);
  }

  async function google() {
    await sb?.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/account` } });
  }

  return (
    <div className="max-w-md">
      <h2 className="text-4xl">{TITLES[mode]}</h2>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {mode === "signup" && <input className={field} placeholder="Prénom" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" aria-label="Prénom" />}
        <input className={field} type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-label="Email" />
        {(mode === "signin" || mode === "signup") && (
          <input className={field} type="password" required minLength={8} placeholder="Mot de passe (8 caractères min.)" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} aria-label="Mot de passe" />
        )}
        {mode === "magic" && (
          <div>
            <input className={field} inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="Code à 6 chiffres (optionnel)" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} aria-label="Code à 6 chiffres" />
            <p className="mt-2 text-xs text-muted">Laisse vide pour recevoir un lien, ou colle le code reçu par email.</p>
          </div>
        )}
        {msg && <p role="status" className={msg.ok ? "text-sm" : "text-sm text-danger"}>{msg.text}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "…" : mode === "magic" && code.length === 6 ? "Valider le code" : TITLES[mode]}</Button>
      </form>
      {mode !== "reset" && <Button variant="outline" size="lg" className="mt-3 w-full" onClick={google}>Continuer avec Google</Button>}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs">
        {mode !== "signin" && <button className="underline underline-offset-4" onClick={() => setMode("signin")}>Se connecter</button>}
        {mode !== "signup" && <button className="underline underline-offset-4" onClick={() => setMode("signup")}>Créer un compte</button>}
        {mode !== "magic" && <button className="underline underline-offset-4" onClick={() => setMode("magic")}>Lien magique</button>}
        {mode !== "reset" && <button className="underline underline-offset-4" onClick={() => setMode("reset")}>Mot de passe oublié</button>}
      </div>
    </div>
  );
}
