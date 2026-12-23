import type { Metadata } from "next";
import { CourtLines } from "@/components/CourtLines";
import { TrackForm } from "@/components/TrackForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Suivre ma commande",
  description: "Suis ta commande Horizon Hoops avec ton numéro de commande et ton email.",
  alternates: { canonical: "/suivi" },
};

export default function Suivi() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <CourtLines className="pointer-events-none absolute -right-48 -top-16 hidden w-[560px] text-ink/[0.08] md:block" />
        <div className="wrap relative py-10 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
            <span>Suivi</span><span>Commandes</span><span>Chartres · FR</span>
          </div>
          <h1 className="mt-8 text-[18vw] leading-[0.76] md:text-[10vw]">Suivi<br /><span className="text-detail">de commande.</span></h1>
          <p className="mt-4 max-w-lg text-sm text-muted">Entre le numéro affiché sur ton reçu (8 caractères) et l&apos;email utilisé au paiement.</p>
        </div>
      </section>

      <section className="wrap py-12 md:py-20">
        <TrackForm />
        <p className="mt-10 max-w-xl text-xs leading-relaxed text-muted">
          Le numéro de commande se trouve dans ton reçu, en haut : <span className="text-ink">#A1B2C3D4</span>. Un souci ? Écris à{" "}
          <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a>.
        </p>
      </section>
    </>
  );
}
