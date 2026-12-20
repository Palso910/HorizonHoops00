import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getStripe } from "@/lib/stripe";
import { eur } from "@/lib/utils";
import { ClearCart } from "./ClearCart";

export const metadata: Metadata = { title: "Commande confirmée", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Success({ searchParams }: { searchParams: { session_id?: string } }) {
  let email: string | null = null;
  let total: number | null = null;
  let paid = false;
  if (searchParams.session_id) {
    try {
      const s = await getStripe().checkout.sessions.retrieve(searchParams.session_id);
      paid = s.payment_status === "paid";
      email = s.customer_details?.email ?? null;
      total = s.amount_total;
    } catch {
      /* session introuvable : on affiche un message neutre */
    }
  }
  return (
    <div className="wrap flex min-h-[70svh] flex-col justify-center py-20">
      {paid && <ClearCart />}
      <p className="eyebrow">{paid ? "Paiement reçu" : "Commande"}</p>
      <h1 className="mt-3 text-6xl leading-[0.95] md:text-9xl">{paid ? "Merci." : "Presque."}</h1>
      <div className="mt-8 max-w-xl space-y-3 text-muted">
        {paid ? (
          <>
            <p>Ta commande{total !== null ? ` de ${eur(total)}` : ""} est confirmée. Un reçu t&apos;est envoyé{email ? ` à ${email}` : ""}.</p>
            <p>Chaque pièce est imprimée à la demande : compte 2 à 7 jours ouvrés de fabrication, puis la livraison. Tu recevras un lien de suivi dès l&apos;expédition.</p>
          </>
        ) : (
          <p>On n&apos;a pas pu confirmer le paiement. Si tu as été débité, écris-nous : on règle ça vite.</p>
        )}
      </div>
      <div className="mt-10 flex gap-3">
        <Button asChild size="lg"><Link href="/shop">Continuer</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/account">Mon compte</Link></Button>
      </div>
    </div>
  );
}
