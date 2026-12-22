import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface PrintfulEvent {
  type?: string;
  data?: {
    order?: { external_id?: string | null };
    shipment?: { tracking_number?: string; tracking_url?: string };
  };
}

/** Webhook Printful : suivi d'expédition. Protégé par ?token= (Printful ne signe pas ses appels). */
export async function POST(req: Request) {
  const token = new URL(req.url).searchParams.get("token");
  if (!process.env.PRINTFUL_WEBHOOK_TOKEN || token !== process.env.PRINTFUL_WEBHOOK_TOKEN) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const evt = (await req.json().catch(() => null)) as PrintfulEvent | null;
  const ext = evt?.data?.order?.external_id;
  if (!evt?.type || !ext || ext.length !== 32) return NextResponse.json({ ok: true });

  const id = `${ext.slice(0, 8)}-${ext.slice(8, 12)}-${ext.slice(12, 16)}-${ext.slice(16, 20)}-${ext.slice(20)}`;
  const admin = getAdmin();
  const now = new Date().toISOString();

  if (evt.type === "package_shipped") {
    await admin
      .from("orders")
      .update({ status: "shipped", tracking_number: evt.data?.shipment?.tracking_number ?? null, tracking_url: evt.data?.shipment?.tracking_url ?? null, updated_at: now })
      .eq("id", id);
  } else if (evt.type === "order_canceled") {
    await admin.from("orders").update({ status: "canceled", updated_at: now }).eq("id", id);
  } else if (evt.type === "order_failed") {
    await admin.from("orders").update({ status: "failed", fulfillment_error: "Échec côté Printful", updated_at: now }).eq("id", id);
  }
  return NextResponse.json({ ok: true });
}
