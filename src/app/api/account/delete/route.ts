import { NextResponse } from "next/server";
import { deleteAccountSchema } from "@/lib/schemas";
import { getAdmin, getUserFromRequest } from "@/lib/supabase/admin";

export const runtime = "nodejs";

/**
 * RGPD : suppression du compte. Profil, adresses, favoris et préférences sont supprimés en cascade.
 * Les commandes sont conservées (obligation comptable) mais détachées du compte (user_id => null).
 */
export async function POST(req: Request) {
  const user = await getUserFromRequest(req).catch(() => null);
  if (!user) return NextResponse.json({ error: "Non connecté." }, { status: 401 });
  if (!deleteAccountSchema.safeParse(await req.json().catch(() => null)).success) {
    return NextResponse.json({ error: 'Confirmation requise : tape "SUPPRIMER".' }, { status: 400 });
  }
  const admin = getAdmin();
  if (user.email) await admin.from("newsletter").delete().eq("email", user.email);
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) return NextResponse.json({ error: "Suppression impossible." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
