import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales", alternates: { canonical: "/legal/mentions" } };

export default function Page() {
  return (
    <LegalPage title="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>{SITE.name} — {LEGAL.status}<br />Responsable : {LEGAL.owner}<br />SIRET : {LEGAL.siret}<br />Adresse : {LEGAL.address}<br />Email : <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />{LEGAL.vatMention}</p>
      <p>Directeur de la publication : {LEGAL.publicationDirector}.</p>
      <h2>Hébergement</h2>
      <p>{LEGAL.host}.</p>
      <h2>Fabrication et expédition</h2>
      <p>Les produits sont imprimés à la demande et expédiés par Printful (prestataire d&apos;impression et de logistique).</p>
      <h2>Paiement</h2>
      <p>Les paiements sont traités par Stripe. {SITE.name} n&apos;a jamais accès à tes données de carte bancaire.</p>
      <h2>Propriété intellectuelle</h2>
      <p>Le nom, le logo, les visuels et les designs {SITE.name} sont protégés. Toute reproduction sans autorisation écrite est interdite.</p>
      <h2>Données personnelles</h2>
      <p>Voir la <a href="/legal/confidentialite">politique de confidentialité</a>.</p>
    </LegalPage>
  );
}
