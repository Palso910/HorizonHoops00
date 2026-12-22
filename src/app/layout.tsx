import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { Providers } from "@/components/Providers";
import { SITE } from "@/lib/site";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: "website", locale: "fr_FR", siteName: SITE.name, title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description, images: [{ url: "/products/tee-black-1.webp", width: 1000, height: 1000, alt: "Horizon Hoops — Drop 0" }] },
  twitter: { card: "summary_large_image", title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description, images: ["/products/tee-black-1.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0A0A08" }, { media: "(prefers-color-scheme: light)", color: "#EFEAE0" }],
};

// Applique la palette, l'accent et la texture enregistrés AVANT le premier affichage (évite le flash).
const noFlash = `try{var d=document.documentElement,p=localStorage.getItem('hh-palette');if(p)d.dataset.palette=p;var a=localStorage.getItem('hh-accent');if(a){var s=JSON.parse(a);d.style.setProperty('--cta',s.rgb);d.style.setProperty('--cta-fg',s.fg)}var t=localStorage.getItem('hh-texture');if(t)d.dataset.texture=t;var c=localStorage.getItem('hh-cursor');if(c)d.dataset.cursor=c}catch(e){}`;

// Préloader : une seule fois par session, décidé avant le premier paint.
const introScript = `try{if(!sessionStorage.getItem('hh-intro')){document.documentElement.setAttribute('data-intro','play');sessionStorage.setItem('hh-intro','1')}}catch(e){}`;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  slogan: SITE.tagline,
  sameAs: [SITE.instagram, SITE.tiktok],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-palette="court" className={`${display.variable} ${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="noise">
        <Intro />
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-cta focus:px-4 focus:py-2 focus:text-ctafg">Aller au contenu</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
