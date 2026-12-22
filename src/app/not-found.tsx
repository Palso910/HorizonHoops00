import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70svh] flex-col justify-center py-20">
      <p className="eyebrow">Erreur 404</p>
      <h1 className="mt-3 text-[26vw] leading-[0.85] md:text-[16vw]">Hors-jeu.</h1>
      <p className="mt-6 max-w-md text-muted">Cette page n&apos;existe pas, ou plus. Retour sur le terrain.</p>
      <div className="mt-8"><Button asChild size="lg"><Link href="/">Accueil</Link></Button></div>
    </div>
  );
}
