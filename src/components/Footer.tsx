import Link from "next/link";
import { Mark } from "@/components/Mark";
import { Newsletter } from "@/components/Newsletter";
import { LEGAL, SITE } from "@/lib/site";

const a = "text-sm text-muted transition-colors hover:text-ink";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Mark className="h-10 w-10" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-muted">Chartres · France</span>
          </div>
          <p className="display mt-6 text-[17vw] leading-[0.78] sm:text-[13vw] lg:text-[8.5vw]">
            Horizon
            <br />
            Hoops
          </p>
          <p className="serif mt-5 text-2xl text-muted md:text-3xl">Au-delà du terrain.</p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
          <div className="space-y-3">
            <p className="eyebrow">Shop</p>
            <Link className={a} href="/shop">Tout le Drop 0</Link><br />
            <Link className={a} href="/product/rise-above-tee">T-shirt Rise Above</Link><br />
            <Link className={a} href="/product/beyond-the-court-hoodie">Hoodie Beyond</Link><br />
            <Link className={a} href="/product/carry-the-game-tote">Sac Carry the Game</Link>
          </div>
          <div className="space-y-3">
            <p className="eyebrow">La maison</p>
            <Link className={a} href="/about">À propos</Link><br />
            <Link className={a} href="/account">Mon compte</Link><br />
            <Link className={a} href="/suivi">Suivre ma commande</Link><br />
            <a className={a} href={SITE.instagram} rel="noopener noreferrer" target="_blank">Instagram</a><br />
            <a className={a} href={SITE.tiktok} rel="noopener noreferrer" target="_blank">TikTok</a><br />
            <a className={a} href={`mailto:${SITE.email}`}>Contact</a>
          </div>
          <div className="space-y-3">
            <p className="eyebrow">Légal</p>
            <Link className={a} href="/legal/mentions">Mentions légales</Link><br />
            <Link className={a} href="/legal/cgv">CGV</Link><br />
            <Link className={a} href="/legal/confidentialite">Confidentialité</Link><br />
            <Link className={a} href="/legal/cookies">Cookies</Link>
          </div>
          <div className="col-span-2 space-y-4 sm:col-span-3">
            <p className="eyebrow">Le signal</p>
            <p className="max-w-sm text-sm text-muted">Un email quand une pièce sort. Pas plus.</p>
            <Newsletter />
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-[10px] uppercase tracking-[0.2em] text-muted md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Horizon Hoops — Chartres</span>
          <span>{LEGAL.vatMention}</span>
          <span>Conçu à Chartres · Imprimé à la demande en Europe</span>
        </div>
      </div>
    </footer>
  );
}
