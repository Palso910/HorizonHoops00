import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getVariant, PRINTFUL_SYNC_IDS } from "@/lib/catalog";
import { sendAdminOrder, sendOrderReceipt } from "@/lib/email";
import { createPrintfulOrder, type PrintfulRecipient } from "@/lib/printful";
import { getStripe } from "@/lib/stripe";
import { getAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ship = {
  name?: string | null;
  address?: { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null } | null;
};

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature");
  if (!secret || !signature) return NextResponse.json({ error: "Webhook non configuré." }, { status: 400 });

  // Corps BRUT obligatoire pour vérifier la signature.
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, secret);
  } catch {
    return NextResponse.json({ error: "Signature invalide." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status === "paid") {
      try {
        await fulfill(session.id);
      } catch (e) {
        // 500 => Stripe rejoue le webhook automatiquement ; fulfill() est idempotent.
        console.error("[stripe webhook]", e);
        return NextResponse.json({ error: "Traitement échoué." }, { status: 500 });
      }
    }
  }
  return NextResponse.json({ received: true });
}

async function fulfill(sessionId: string) {
  const admin = getAdmin();
  const session = await getStripe().checkout.sessions.retrieve(sessionId);

  // 1) Commande : une seule ligne par session Stripe (unique stripe_session_id) => pas de doublon.
  let { data: order } = await admin.from("orders").select("id, printful_order_id").eq("stripe_session_id", session.id).maybeSingle();

  const cart = (session.metadata?.cart ?? "")
    .split(";")
    .filter(Boolean)
    .map((p) => {
      const [sku, qty] = p.split(":");
      return { sku, qty: Number(qty) };
    });
  const variants = cart.map((c) => ({ ...c, v: getVariant(c.sku) })).filter((c) => c.v);
  if (!variants.length) throw new Error(`Panier illisible pour la session ${session.id}`);

  const s = session as unknown as { shipping_details?: Ship; collected_information?: { shipping_details?: Ship } };
  const ship = s.shipping_details ?? s.collected_information?.shipping_details ?? null;
  const email = session.customer_details?.email ?? null;
  const userId = session.metadata?.user_id || session.client_reference_id || null;

  if (!order) {
    const { data: created, error } = await admin
      .from("orders")
      .insert({
        user_id: userId,
        email,
        stripe_session_id: session.id,
        stripe_payment_intent: typeof session.payment_intent === "string" ? session.payment_intent : null,
        status: "paid",
        amount_total: session.amount_total ?? 0,
        shipping_amount: session.total_details?.amount_shipping ?? 0,
        currency: session.currency ?? "eur",
        shipping_address: ship,
      })
      .select("id, printful_order_id")
      .single();
    if (error?.code === "23505") {
      // Course entre deux webhooks : l'autre a gagné, on relit.
      ({ data: order } = await admin.from("orders").select("id, printful_order_id").eq("stripe_session_id", session.id).single());
    } else if (error) {
      throw error;
    } else {
      order = created;
      await admin.from("order_items").insert(
        variants.map(({ sku, qty, v }) => ({
          order_id: created.id,
          sku,
          name: v!.product.name,
          color: v!.color.label,
          size: v!.size,
          quantity: qty,
          unit_amount: v!.product.priceCents,
        }))
      );
      // Reçu envoyé une seule fois (branche de création). Une erreur d'email ne bloque pas la commande.
      const mailInput = {
        email,
        name: session.customer_details?.name,
        orderId: created.id,
        amountCents: session.amount_total ?? 0,
        items: variants.map(({ qty, v }) => ({ name: `${v!.product.name} · ${v!.color.label}${v!.size !== "UNI" ? ` · ${v!.size}` : ""}`, qty })),
        shipping: ship,
      };
      try { await sendOrderReceipt(mailInput); } catch (e) { console.error("[receipt]", e); }
      try { await sendAdminOrder(mailInput); } catch (e) { console.error("[admin order mail]", e); }
    }
  }
  if (!order) throw new Error("Commande introuvable après insertion.");
  if (order.printful_order_id) return; // déjà envoyée à Printful

  // 2) Envoi à Printful (external_id = id de commande => pas de doublon côté Printful non plus).
  try {
    const { data: rows, error } = await admin.from("variants").select("sku, printful_sync_variant_id").in("sku", variants.map((c) => c.sku));
    if (error) throw error;
    const items = variants.map((c) => {
      const id = rows?.find((r) => r.sku === c.sku)?.printful_sync_variant_id ?? PRINTFUL_SYNC_IDS[c.sku];
      if (!id) throw new Error(`printful_sync_variant_id manquant pour ${c.sku}`);
      return { sync_variant_id: Number(id), quantity: c.qty };
    });
    if (!ship?.address?.line1 || !ship.address.city || !ship.address.postal_code || !ship.address.country) {
      throw new Error("Adresse de livraison incomplète.");
    }
    const recipient: PrintfulRecipient = {
      name: ship.name ?? session.customer_details?.name ?? "Client",
      address1: ship.address.line1,
      address2: ship.address.line2 ?? undefined,
      city: ship.address.city,
      state_code: ship.address.state ?? undefined,
      country_code: ship.address.country,
      zip: ship.address.postal_code,
      phone: session.customer_details?.phone ?? undefined,
      email: email ?? undefined,
    };
    const printfulId = await createPrintfulOrder({ externalId: order.id.replace(/-/g, ""), recipient, items });
    await admin
      .from("orders")
      .update({ printful_order_id: printfulId, status: "in_production", fulfillment_error: null, updated_at: new Date().toISOString() })
      .eq("id", order.id);
  } catch (e) {
    await admin
      .from("orders")
      .update({ fulfillment_error: e instanceof Error ? e.message : String(e), updated_at: new Date().toISOString() })
      .eq("id", order.id);
    throw e;
  }
}
