import "server-only";

const API = "https://api.emailjs.com/api/v1.0/email/send";

export interface EmailParams {
  to_email: string;
  to_name?: string;
  [key: string]: unknown;
}

/** EmailJS est facultatif : sans variables, l'envoi est simplement ignoré. */
export function emailConfigured() {
  return Boolean(process.env.EMAILJS_SERVICE_ID && process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
}

/**
 * Envoie un email via EmailJS (API REST, côté serveur).
 * La clé privée reste sur le serveur : jamais de NEXT_PUBLIC_ dessus.
 */
export async function sendEmail(templateId: string | undefined, params: EmailParams) {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;
  if (!serviceId || !publicKey || !templateId) return { skipped: true as const };

  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: params,
    }),
  });
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return { ok: true as const };
}

type Shipping = {
  name?: string | null;
  address?: { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null } | null;
} | null;

function orderParams(input: { name?: string | null; email?: string | null; orderId: string; amountCents: number; items: { name: string; qty: number }[]; shipping?: Shipping }) {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://horizonhoops.vercel.app";
  const a = input.shipping?.address;
  return {
    to_name: input.name || "Client",
    order_id: input.orderId.slice(0, 8).toUpperCase(),
    order_date: new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" }),
    amount: `${(input.amountCents / 100).toFixed(2).replace(".", ",")} €`,
    items: input.items.map((i) => `${i.qty} × ${i.name}`).join("  ·  "),
    items_count: String(input.items.reduce((n, i) => n + i.qty, 0)),
    shipping_name: input.shipping?.name ?? "Client",
    shipping_address: [a?.line1, a?.line2].filter(Boolean).join(", "),
    shipping_zip: a?.postal_code ?? "",
    shipping_city: a?.city ?? "",
    shipping_country: a?.country ?? "",
    shop_url: `${site}/shop`,
    account_url: `${site}/account`,
    track_url: `${site}/suivi`,
    site_url: site,
  };
}

/** Reçu client. Appelé une seule fois, à la création de la commande. */
export async function sendOrderReceipt(input: {
  email?: string | null;
  name?: string | null;
  orderId: string;
  amountCents: number;
  items: { name: string; qty: number }[];
  shipping?: Shipping;
}) {
  if (!input.email) return { skipped: true as const };
  return sendEmail(process.env.EMAILJS_TEMPLATE_RECEIPT, { ...orderParams(input), to_email: input.email });
}

/** Notification interne : tu reçois un email à chaque commande. */
export async function sendAdminOrder(input: {
  email?: string | null;
  name?: string | null;
  orderId: string;
  amountCents: number;
  items: { name: string; qty: number }[];
  shipping?: Shipping;
}) {
  const to = process.env.ORDER_NOTIFICATION_EMAIL;
  if (!to) return { skipped: true as const };
  const params = orderParams(input);
  return sendEmail(process.env.EMAILJS_TEMPLATE_ADMIN, {
    ...params,
    to_email: to,
    customer_email: input.email ?? "",
    customer_name: input.name ?? "Client",
    shipping_city: params.shipping_city,
    shipping_country: params.shipping_country,
  });
}
