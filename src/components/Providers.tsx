"use client";
import { ThemeProvider } from "next-themes";
import { useEffect, type ReactNode } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { ClubToast } from "@/components/ClubToast";
import { CookieBanner } from "@/components/CookieBanner";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ThemeSync } from "@/components/ThemeSync";
import { useCart } from "@/lib/cart";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => { void useCart.persist.rehydrate(); }, []);
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem storageKey="hh-mode" disableTransitionOnChange>
      <ThemeSync />
      <ScrollProgress />
      {children}
      <CartDrawer />
      <ClubToast />
      <CookieBanner />
      <Cursor />
    </ThemeProvider>
  );
}
