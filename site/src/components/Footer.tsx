import Link from "next/link";
import { Mark } from "@/components/Mark";
import { Newsletter } from "@/components/Newsletter";
import { LEGAL, SITE } from "@/lib/site";

const col = "space-y-3 text-sm";
const a = "text-muted hover:text-ink";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Mark className="h-10 w-10" />
          <p className="font-display text-3xl uppercase leading-none">Beyond<br />the Court.</p>
          <Newsletter />
        </div>
        <div className={col}><p className="eyebrow">Shop</p><Link className={a} href="/shop">Tout le Drop 0</Link><br /><Link className={a} href="/product/rise-above-tee">T-shirt</Link><br /><Link className={a} href="/product/beyond-the-court-hoodie">Hoodie</Link><br /><Link className={a} href="/product/carry-the-game-tote">Sac</Link></div>
        <div className={col}><p className="eyebrow">Marque</p><Link className={a} href="/about">À propos</Link><br /><Link className={a} href="/account">Mon compte</Link><br /><a className={a} href={SITE.instagram} rel="noopener noreferrer" target="_blank">Instagram</a><br /><a className={a} href={SITE.tiktok} rel="noopener noreferrer" target="_blank">TikTok</a><br /><a className={a} href={`mailto:${SITE.email}`}>Contact</a></div>
        <div className={col}><p className="eyebrow">Légal</p><Link className={a} href="/legal/mentions">Mentions légales</Link><br /><Link className={a} href="/legal/cgv">CGV</Link><br /><Link className={a} href="/legal/confidentialite">Confidentialité</Link><br /><Link className={a} href="/legal/cookies">Cookies</Link></div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-[11px] uppercase tracking-wider2 text-muted md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Horizon Hoops — Paris</span>
          <span>{LEGAL.vatMention}</span>
        </div>
      </div>
    </footer>
  );
}
