"use client";
import { Menu, Palette, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "@/components/Mark";
import { ThemePanel } from "@/components/ThemePanel";
import { Drawer } from "@/components/ui/drawer";
import { cartCount, useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/drop/0", label: "Le Drop" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "Histoire" },
  { href: "/account", label: "Compte" },
];

const TICKER = ["Drop 0 · Rise Above Vol. 01", "Livraison offerte en Europe", "Imprimé à la commande · zéro surproduction", "Chartres, France", "Retours 14 jours"];

export function Header() {
  const pathname = usePathname();
  const { lines, setOpen } = useCart();
  const [mounted, setMounted] = useState(false);
  const [menu, setMenu] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  useEffect(() => setMounted(true), []);
  const count = mounted ? cartCount(lines) : 0;
  const icon = "relative flex h-10 w-10 items-center justify-center transition-colors hover:bg-ink/5";

  return (
    <header className="sticky top-0 z-30">
      <div className="overflow-hidden bg-ink py-2 text-base">
        <div className="marquee-track fast flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={k === 1}>
              {TICKER.map((t) => (
                <span key={t} className="flex items-center gap-6 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.24em]">
                  {t} <span className="text-detail">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-line bg-base/90 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-4 md:h-20">
          <div className="flex items-center gap-2 md:hidden">
            <button className={icon} aria-label="Ouvrir le menu" onClick={() => setMenu(true)}>
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <Link href="/" className="flex items-center gap-3" aria-label="Horizon Hoops — accueil">
            <Mark className="h-8 w-8 md:h-9 md:w-9" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg uppercase tracking-[0.14em] md:text-xl">Horizon Hoops</span>
              <span className="mt-0.5 hidden text-[9px] font-semibold uppercase tracking-[0.34em] text-muted sm:block">Chartres · Est. 2026</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
            {NAV.map((n) => {
              const active = n.href === "/shop" ? pathname === "/shop" : pathname === n.href;
              return (
                <Link key={n.href} href={n.href} className={cn("relative py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors hover:text-detail", active && "text-detail")}>
                  {n.label}
                  {active && <span className="absolute inset-x-0 -bottom-0.5 h-px bg-detail" aria-hidden />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center">
            <button className={icon} aria-label="Apparence et thème" onClick={() => setThemeOpen(true)}>
              <Palette className="h-5 w-5" />
            </button>
            <Link href="/account" className={`${icon} hidden md:flex`} aria-label="Mon compte">
              <User className="h-5 w-5" />
            </Link>
            <button className={cn(icon, "w-auto gap-2 px-2 md:px-3")} aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`} onClick={() => setOpen(true)}>
              <ShoppingBag className="h-5 w-5" />
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] md:inline">Panier</span>
              <span className="flex h-5 min-w-5 items-center justify-center bg-detail px-1 text-[10px] font-bold text-white">{count}</span>
            </button>
          </div>
        </div>
      </div>

      <Drawer open={menu} onOpenChange={setMenu} title="Menu" side="left">
        <nav className="flex flex-col" aria-label="Menu mobile">
          {[{ href: "/", label: "Accueil" }, ...NAV].map((n, i) => (
            <Link key={`${n.href}-${i}`} href={n.href} onClick={() => setMenu(false)} className="flex items-baseline justify-between border-b border-line py-4 font-display text-3xl uppercase">
              {n.label} <span className="num text-muted">0{i + 1}</span>
            </Link>
          ))}
        </nav>
        <p className="serif mt-8 text-2xl text-muted">Chartres, au-delà du terrain.</p>
      </Drawer>

      <Drawer open={themeOpen} onOpenChange={setThemeOpen} title="Apparence">
        <ThemePanel />
      </Drawer>
    </header>
  );
}
