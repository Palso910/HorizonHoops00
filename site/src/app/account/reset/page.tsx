"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getSupabase } from "@/lib/supabase/client";

export default function Reset() {
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = (await getSupabase()?.auth.updateUser({ password })) ?? { error: { message: "Comptes non activés." } };
    setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "Mot de passe mis à jour." });
  }

  return (
    <div className="wrap max-w-md py-16">
      <h1 className="text-5xl">Nouveau mot de passe</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Nouveau mot de passe" aria-label="Nouveau mot de passe" autoComplete="new-password"
          className="h-12 w-full border-b border-ink/40 bg-transparent px-1 text-sm focus:border-ink focus:outline-none" />
        {msg && <p role="status" className={msg.ok ? "text-sm" : "text-sm text-danger"}>{msg.text}</p>}
        <Button type="submit" size="lg" className="w-full">Enregistrer</Button>
      </form>
      {msg?.ok && <p className="mt-6 text-sm"><Link href="/account" className="underline underline-offset-4">Aller à mon compte</Link></p>}
    </div>
  );
}
