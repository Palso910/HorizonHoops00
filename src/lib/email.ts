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

/** Reçu de commande. Appelé une seule fois, à la création de la commande. */
export async function sendOrderReceipt(input: {
  email?: string | null;
  name?: string | null;
  orderId: string;
  amountCents: number;
  items: { name: string; qty: number }[];
}) {
  if (!input.email) return { skipped: true as const };
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://horizonhoops.vercel.app";
  return sendEmail(process.env.EMAILJS_TEMPLATE_RECEIPT, {
    to_email: input.email,
    to_name: input.name ?? "Client",
    order_id: input.orderId.slice(0, 8).toUpperCase(),
    amount: `${(input.amountCents / 100).toFixed(2).replace(".", ",")} €`,
    items: input.items.map((i) => `${i.qty} × ${i.name}`).join("\n"),
    shop_url: `${site}/shop`,
    account_url: `${site}/account`,
  });
}
