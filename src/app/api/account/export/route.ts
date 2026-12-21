import { NextResponse } from "next/server";
import { getAdmin, getUserFromRequest } from "@/lib/supabase/admin";

export const runtime = "nodejs";

/** RGPD : export de toutes les données liées au compte (droit d'accès / portabilité). */
export async function GET(req: Request) {
  const user = await getUserFromRequest(req).catch(() => null);
  if (!user) return NextResponse.json({ error: "Non connecté." }, { status: 401 });
  const admin = getAdmin();

  const [profile, preferences, addresses, wishlist, orders, newsletter] = await Promise.all([
    admin.from("profiles").select("*").eq("id", user.id),
    admin.from("user_preferences").select("*").eq("user_id", user.id),
    admin.from("addresses").select("*").eq("user_id", user.id),
    admin.from("wishlist").select("*").eq("user_id", user.id),
    admin.from("orders").select("*, order_items(*)").eq("user_id", user.id),
    user.email ? admin.from("newsletter").select("*").eq("email", user.email) : Promise.resolve({ data: [] }),
  ]);

  const payload = {
    exported_at: new Date().toISOString(),
    account: { id: user.id, email: user.email, created_at: user.created_at },
    profile: profile.data,
    preferences: preferences.data,
    addresses: addresses.data,
    wishlist: wishlist.data,
    orders: orders.data,
    newsletter: newsletter.data,
  };
  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: { "Content-Type": "application/json", "Content-Disposition": 'attachment; filename="horizon-hoops-mes-donnees.json"' },
  });
}
