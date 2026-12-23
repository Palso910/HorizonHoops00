import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  ref: z.string().trim().min(4).max(36),
  email: z.string().trim().email(),
});

const STATUS: Record<string, string> = {
  paid: "Payée",
  in_production: "En production",
  shipped: "Expédiée",
  delivered: "Livrée",
  canceled: "Annulée",
  failed: "À vérifier",
};

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Numéro de commande ou email invalide." }, { status: 400 });

  const ref = parsed.data.ref.replace(/[^a-z0-9]/gi, "").slice(0, 8).toLowerCase();

  try {
    const admin = getAdmin();
    const { data, error } = await admin
      .from("orders")
      .select("public_ref,status,tracking_url,created_at,amount_total,order_items(name,quantity)")
      .eq("public_ref", ref)
      .ilike("email", parsed.data.email)
      .maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Aucune commande ne correspond à ce numéro et cet email." }, { status: 404 });
    return NextResponse.json({ order: { ...data, status_label: STATUS[data.status as string] ?? data.status } });
  } catch (e) {
    console.error("[track]", e);
    return NextResponse.json({ error: "Suivi momentanément indisponible." }, { status: 500 });
  }
}
