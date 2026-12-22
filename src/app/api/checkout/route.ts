import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/schemas";
import { getVariant } from "@/lib/catalog";
import { SHIPPING, SITE } from "@/lib/site";
import { getStripe } from "@/lib/stripe";
import { getUserFromRequest } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Panier invalide." }, { status: 400 });

  // Les prix viennent TOUJOURS du catalogue serveur, jamais du navigateur.
  const lines = [];
  for (const it of parsed.data.items) {
    const v = getVariant(it.sku);
    if (!v) return NextResponse.json({ error: `Article inconnu : ${it.sku}` }, { status: 400 });
    lines.push({ v, qty: it.qty });
  }
  const subtotal = lines.reduce((n, l) => n + l.v.product.priceCents * l.qty, 0);
  const free = subtotal >= SHIPPING.freeFromCents;

  let user = null;
  try {
    user = await getUserFromRequest(req);
  } catch {
    user = null; // Supabase non configuré : achat invité
  }

  const https = SITE.url.startsWith("https://");
  const cart = lines.map((l) => `${l.v.sku}:${l.qty}`).join(";");

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      locale: "fr",
      line_items: lines.map(({ v, qty }) => ({
        quantity: qty,
        price_data: {
          currency: "eur",
          unit_amount: v.product.priceCents,
          product_data: {
            name: v.product.name,
            description: `${v.color.label} · ${v.size === "UNI" ? "Taille unique" : v.size}`,
            ...(https ? { images: [`${SITE.url}${v.color.images[0]}`] } : {}),
          },
        },
      })),
      shipping_address_collection: { allowed_countries: [...SHIPPING.countries] },
      phone_number_collection: { enabled: true },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: free ? "Livraison offerte" : "Livraison standard",
            fixed_amount: { amount: free ? 0 : SHIPPING.standardCents, currency: "eur" },
            delivery_estimate: { minimum: { unit: "business_day", value: 5 }, maximum: { unit: "business_day", value: 12 } },
          },
        },
      ],
      allow_promotion_codes: true,
      customer_email: user?.email ?? undefined,
      client_reference_id: user?.id,
      metadata: { cart, user_id: user?.id ?? "" },
      success_url: `${SITE.url}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE.url}/shop`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("[checkout]", e);
    return NextResponse.json({ error: "Impossible de démarrer le paiement." }, { status: 500 });
  }
}
