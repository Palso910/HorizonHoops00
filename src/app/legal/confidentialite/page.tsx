import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Politique de confidentialité", alternates: { canonical: "/legal/confidentialite" } };

export default function Page() {
  return (
    <LegalPage title="Confidentialité">
      <h2>Responsable du traitement</h2>
      <p>{SITE.name}, {LEGAL.owner}, {LEGAL.address} — <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <h2>Données collectées et finalités</h2>
      <ul>
        <li><strong>Commande</strong> : nom, adresse de livraison, email, téléphone, contenu de la commande. Base légale : exécution du contrat. Conservation : 10 ans (obligations comptables).</li>
        <li><strong>Compte</strong> : email, nom, adresses, favoris, préférences d&apos;affichage. Base légale : exécution du contrat. Conservation : jusqu&apos;à suppression du compte.</li>
        <li><strong>Newsletter</strong> : email. Base légale : consentement. Conservation : jusqu&apos;au retrait du consentement, au plus 3 ans sans interaction.</li>
        <li><strong>Préférences d&apos;interface</strong> (thème, panier) : stockées dans ton navigateur ; synchronisées avec ton compte si tu es connecté.</li>
      </ul>
      <h2>Destinataires et sous-traitants</h2>
      <p>Stripe (paiement), Supabase (comptes et base de données), Printful (impression et expédition : nom, adresse, téléphone), Vercel (hébergement). Certains de ces prestataires sont situés hors de l&apos;Union européenne ; les transferts sont encadrés par des garanties appropriées (clauses contractuelles types ou cadre de protection des données UE-États-Unis).</p>
      <h2>Tes droits</h2>
      <p>Accès, rectification, effacement, limitation, opposition, portabilité. Depuis ton compte (onglet « Données »), tu peux exporter toutes tes données et supprimer ton compte. Les commandes sont conservées de façon dissociée du compte pour respecter les obligations comptables. Tu peux aussi écrire à {SITE.email}. En cas de désaccord, tu peux saisir la CNIL (cnil.fr).</p>
      <h2>Mineurs</h2>
      <p>En France, le consentement numérique est possible dès 15 ans. En dessous, l&apos;accord d&apos;un parent est requis pour créer un compte ou s&apos;abonner à la newsletter.</p>
      <h2>Cookies</h2>
      <p>Voir la <a href="/legal/cookies">page cookies</a>.</p>
    </LegalPage>
  );
}
