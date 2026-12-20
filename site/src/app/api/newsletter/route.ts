import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/schemas";
import { getAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const parsed = newsletterSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Email ou consentement invalide." }, { status: 400 });
  try {
    const { error } = await getAdmin()
      .from("newsletter")
      .upsert({ email: parsed.data.email, source: parsed.data.source ?? "site", consent_at: new Date().toISOString(), unsubscribed_at: null }, { onConflict: "email" });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[newsletter]", e);
    return NextResponse.json({ error: "Inscription impossible pour le moment." }, { status: 500 });
  }
}
