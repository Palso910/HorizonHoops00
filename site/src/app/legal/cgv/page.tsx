import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL, SHIPPING, SITE } from "@/lib/site";
import { eur } from "@/lib/utils";

export const metadata: Metadata = { title: "Conditions générales de vente", alternates: { canonical: "/legal/cgv" } };

export default function Page() {
  return (
    <LegalPage title="Conditions générales de vente">
      <h2>1. Vendeur</h2>
      <p>{SITE.name}, {LEGAL.status}, SIRET {LEGAL.siret}, {LEGAL.address}. Contact : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. {LEGAL.vatMention}.</p>
      <h2>2. Produits</h2>
      <p>Les produits sont ceux présentés sur le site au moment de la commande. Chaque article est imprimé à la demande : de légères variations de teinte ou de placement d&apos;impression (quelques millimètres) sont normales. Les photos sont des simulations (mockups).</p>
      <h2>3. Prix</h2>
      <p>Les prix sont indiqués en euros, toutes taxes comprises. {LEGAL.vatMention}. Les frais de livraison sont ajoutés avant le paiement : {eur(SHIPPING.standardCents)}, offerts à partir de {eur(SHIPPING.freeFromCents)} d&apos;achats.</p>
      <h2>4. Commande</h2>
      <p>La commande est définitive après validation du paiement. Un email de confirmation est envoyé. {SITE.name} peut refuser ou annuler une commande en cas d&apos;erreur manifeste de prix, de problème de paiement ou d&apos;adresse invalide ; le client est alors intégralement remboursé.</p>
      <h2>5. Paiement</h2>
      <p>Paiement par carte bancaire via Stripe, au moment de la commande. Le paiement est sécurisé ; {SITE.name} ne conserve aucune donnée de carte.</p>
      <h2>6. Fabrication et livraison</h2>
      <p>Livraison en {SHIPPING.countries.join(", ")}. Délai indicatif : 2 à 7 jours ouvrés de fabrication, puis 3 à 6 jours ouvrés de transport. Ces délais sont des estimations et non des engagements. Un lien de suivi est envoyé à l&apos;expédition. En cas de retard supérieur à 30 jours, le client peut annuler la commande dans les conditions de l&apos;article L216-2 du Code de la consommation.</p>
      <h2>7. Droit de rétractation</h2>
      <p>Le client consommateur dispose de 14 jours à compter de la réception pour se rétracter sans motif (articles L221-18 et suivants du Code de la consommation). Pour l&apos;exercer, il écrit à {SITE.email} en indiquant sa commande ; l&apos;adresse de retour lui est alors communiquée. Les frais de retour sont à sa charge. Les articles doivent être renvoyés non portés, non lavés, dans leur état d&apos;origine.</p>
      <p>Le remboursement intervient au plus tard 14 jours après la communication de la décision de rétractation, par le moyen de paiement utilisé ; il peut être différé jusqu&apos;à réception des articles.</p>
      <p>Modèle de formulaire : « À l&apos;attention de {SITE.name}, {SITE.email} — Je vous notifie ma rétractation du contrat portant sur la commande n° … passée le … reçue le … Nom, adresse, date, signature. »</p>
      <h2>8. Garanties légales</h2>
      <p>Le client bénéficie de la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation, 2 ans à compter de la délivrance) et de la garantie des vices cachés (articles 1641 et suivants du Code civil). En cas d&apos;article défectueux ou erroné, écris-nous avec une photo : remplacement ou remboursement.</p>
      <h2>9. Données personnelles</h2>
      <p>Voir la <a href="/legal/confidentialite">politique de confidentialité</a>.</p>
      <h2>10. Médiation et droit applicable</h2>
      <p>Après une réclamation écrite restée sans réponse satisfaisante, le consommateur peut recourir gratuitement au médiateur de la consommation : {LEGAL.mediator}. Les présentes CGV sont soumises au droit français.</p>
    </LegalPage>
  );
}
