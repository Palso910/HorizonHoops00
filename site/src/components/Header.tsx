"use client";
import { Menu, Moon, Palette, ShoppingBag, Sun, User } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Mark } from "@/components/Mark";
import { ThemePanel } from "@/components/ThemePanel";
import { Drawer } from "@/components/ui/drawer";
import { cartCount, useCart } from "@/lib/cart";
import { savePrefs } from "@/lib/prefs";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "À propos" },
  { href: "/account", label: "Compte" },
];

export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const { lines, setOpen } = useCart();
  const [mounted, setMounted] = useState(false);
  const [menu, setMenu] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  useEffect(() => setMounted(true), []);
  const count = mounted ? cartCount(lines) : 0;
  const dark = resolvedTheme === "dark";
  const toggle = () => { const m = dark ? "light" : "dark"; setTheme(m); void savePrefs({ mode: m }); };
  const icon = "relative flex h-10 w-10 items-center justify-center hover:bg-ink/5";

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-base/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 md:hidden">
          <button className={icon} aria-label="Menu" onClick={() => setMenu(true)}><Menu className="h-5 w-5" /></button>
        </div>
        <Link href="/" className="flex items-center gap-3" aria-label="Horizon Hoops — accueil">
          <Mark className="h-7 w-7" />
          <span className="font-display text-lg uppercase tracking-[0.18em]">Horizon Hoops</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="text-[12px] font-semibold uppercase tracking-wider2 hover:text-link">{n.label}</Link>)}
        </nav>
        <div className="flex items-center">
          <button className={icon} aria-label={dark ? "Passer en mode jour" : "Passer en mode nuit"} onClick={toggle}>
            {mounted && dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button className={icon} aria-label="Apparence" onClick={() => setThemeOpen(true)}><Palette className="h-5 w-5" /></button>
          <Link href="/account" className={`${icon} hidden md:flex`} aria-label="Mon compte"><User className="h-5 w-5" /></Link>
          <button className={icon} aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`} onClick={() => setOpen(true)}>
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-cta px-1 text-[10px] font-bold text-ctafg">{count}</span>}
          </button>
        </div>
      </div>
      <Drawer open={menu} onOpenChange={setMenu} title="Menu" side="left">
        <nav className="flex flex-col gap-1" aria-label="Menu mobile">
          {[{ href: "/", label: "Accueil" }, ...NAV].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="border-b border-line py-4 font-display text-3xl uppercase">{n.label}</Link>
          ))}
        </nav>
      </Drawer>
      <Drawer open={themeOpen} onOpenChange={setThemeOpen} title="Apparence"><ThemePanel /></Drawer>
    </header>
  );
}
