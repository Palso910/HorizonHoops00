import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Client service_role : SERVEUR UNIQUEMENT (contourne la RLS). */
export function getAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let validUrl = false;
  try { const u = new URL(url ?? ""); validUrl = u.protocol === "https:" || u.protocol === "http:"; } catch {}
  if (!validUrl || !key) throw new Error("Supabase admin non configuré (NEXT_PUBLIC_SUPABASE_URL invalide ou SUPABASE_SERVICE_ROLE_KEY manquante).");
  return createClient(url!, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Identifie l'utilisateur à partir de l'en-tête Authorization: Bearer <access_token>. */
export async function getUserFromRequest(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data, error } = await getAdmin().auth.getUser(token);
  return error || !data.user ? null : data.user;
}
