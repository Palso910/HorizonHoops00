import "server-only";

export interface PrintfulRecipient {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state_code?: string;
  country_code: string;
  zip: string;
  phone?: string;
  email?: string;
}

export interface PrintfulItem {
  sync_variant_id: number;
  quantity: number;
}

/** Crée la commande chez Printful. external_id = id de notre commande (unique, 32 caractères max). */
export async function createPrintfulOrder(input: { externalId: string; recipient: PrintfulRecipient; items: PrintfulItem[] }) {
  const token = process.env.PRINTFUL_API_TOKEN;
  if (!token) throw new Error("PRINTFUL_API_TOKEN manquant.");
  const confirm = process.env.PRINTFUL_AUTO_CONFIRM === "true";

  const headers: Record<string, string> = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  if (process.env.PRINTFUL_STORE_ID) headers["X-PF-Store-Id"] = process.env.PRINTFUL_STORE_ID;

  const res = await fetch(`https://api.printful.com/orders?confirm=${confirm}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ external_id: input.externalId, recipient: input.recipient, items: input.items }),
  });
  const json = (await res.json().catch(() => ({}))) as { result?: { id?: number }; error?: { message?: string } };
  if (!res.ok || !json.result?.id) {
    throw new Error(`Printful ${res.status}: ${json.error?.message ?? "réponse invalide"}`);
  }
  return json.result.id;
}
