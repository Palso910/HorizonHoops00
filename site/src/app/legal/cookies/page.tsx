import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookies", alternates: { canonical: "/legal/cookies" } };

export default function Page() {
  return (
    <LegalPage title="Cookies et stockage local">
      <h2>Essentiels (sans consentement)</h2>
      <ul>
        <li><strong>hh-cart</strong> : mémorise ton panier.</li>
        <li><strong>hh-mode, hh-palette, hh-accent</strong> : mémorisent ton thème (jour/nuit, palette, accent).</li>
        <li><strong>hh-wishlist</strong> : tes favoris, si tu n&apos;es pas connecté.</li>
        <li><strong>hh-consent</strong> : retient ton choix sur ce bandeau.</li>
        <li><strong>Session Supabase</strong> : te garde connecté à ton compte.</li>
        <li><strong>Stripe</strong> : le paiement a lieu sur la page sécurisée de Stripe, qui dépose ses propres cookies de sécurité et de prévention de la fraude.</li>
      </ul>
      <h2>Mesure d&apos;audience</h2>
      <p>Aucun outil d&apos;audience n&apos;est chargé sans ton accord explicite. Tu peux changer d&apos;avis en effaçant les données du site dans ton navigateur : le bandeau réapparaîtra.</p>
    </LegalPage>
  );
}
