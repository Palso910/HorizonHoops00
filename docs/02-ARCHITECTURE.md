# Architecture technique

> `horizon-hoop-final` · Next.js 14 (App Router) · TypeScript strict · Tailwind · Radix · Zustand · Framer Motion · Supabase · Stripe · Printful.

---

## 1. Vue d'ensemble

```
Navigateur
  ├─ UI Next.js (server components + client components)
  ├─ Panier Zustand (localStorage : hh-cart)
  ├─ Thème next-themes (hh-mode, hh-palette, hh-accent)
  └─ Supabase Auth (session)
          │
          ▼
Next.js sur Vercel
  ├─ /api/checkout ─────────────► Stripe Checkout
  ├─ /api/stripe/webhook ◄────── Stripe (checkout.session.completed)
  │        └─ écrit la commande dans Supabase ─► Printful (order API)
  ├─ /api/printful/webhook ◄──── Printful (package_shipped, order_failed…)
  ├─ /api/newsletter ──────────► Supabase (newsletter_subscribers)
  ├─ /api/account/export ──────► Supabase (RGPD)
  └─ /api/account/delete ──────► Supabase (RGPD)
```

**Principe clé :** le navigateur n'envoie que des `sku` + quantités. Les prix, les variantes et les frais de livraison sont recalculés côté serveur à partir de `src/lib/catalog.ts`.

---

## 2. Arborescence

```
horizon-hoop-final/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                 polices, métadonnées, JSON-LD, providers
│  │  ├─ page.tsx                   home éditoriale
│  │  ├─ globals.css                design system + palettes
│  │  ├─ template.tsx               transition de page
│  │  ├─ shop/page.tsx              shop par catégories
│  │  ├─ product/[slug]/page.tsx     fiche générée (SSG)
│  │  ├─ about/page.tsx             histoire de la maison
│  │  ├─ account/                   compte, connexion, reset
│  │  ├─ checkout/success/          confirmation + vidage du panier
│  │  ├─ legal/                     mentions, CGV, confidentialité, cookies
│  │  ├─ api/
│  │  │  ├─ checkout/route.ts
│  │  │  ├─ stripe/webhook/route.ts
│  │  │  ├─ printful/webhook/route.ts
│  │  │  ├─ newsletter/route.ts
│  │  │  └─ account/{export,delete}/route.ts
│  │  ├─ not-found.tsx · robots.ts · sitemap.ts · manifest.ts · icon.svg
│  ├─ components/
│  │  ├─ Header.tsx · Footer.tsx · Providers.tsx
│  │  ├─ ProductCard.tsx · ProductView.tsx · CartDrawer.tsx
│  │  ├─ Marquee.tsx · SectionHead.tsx · CourtLines.tsx
│  │  ├─ Faq.tsx · Newsletter.tsx · Reveal.tsx
│  │  ├─ Mark.tsx · Cursor.tsx · CookieBanner.tsx
│  │  ├─ ThemePanel.tsx · ThemeSync.tsx · WishlistButton.tsx
│  │  └─ ui/ (button, accordion, drawer)
│  └─ lib/
│     ├─ catalog.ts       produits, variantes, SKU
│     ├─ cart.ts          panier Zustand persisté
│     ├─ site.ts          identité, livraison, mentions légales
│     ├─ themes.ts        palettes
│     ├─ prefs.ts         thème + accent (localStorage / Supabase)
│     ├─ stripe.ts        client Stripe serveur
│     ├─ printful.ts      création de commande Printful
│     ├─ supabase/        client navigateur + admin serveur
│     ├─ schemas.ts       validation Zod
│     ├─ color.ts         contraste / couleurs
│     └─ utils.ts         cn, eur
├─ public/
│  ├─ products/           packshots webp
│  └─ icon.svg
├─ brand/
│  ├─ logo/               SVG de marque
│  └─ designs/            designs source du Drop 0
├─ supabase/schema.sql
├─ docs/
├─ tailwind.config.ts · next.config.mjs · tsconfig.json
└─ package.json
```

---

## 3. Routes

| Route | Type | Rôle |
|---|---|---|
| `/` | statique | Home éditoriale |
| `/shop` | statique | Catalogue par catégorie |
| `/product/[slug]` | SSG | Fiche produit (3 pages générées) |
| `/about` | statique | Histoire |
| `/account` · `/account/reset` | statique | Compte / mot de passe |
| `/checkout/success` | dynamique | Retour Stripe |
| `/legal/*` | statique | Mentions, CGV, confidentialité, cookies |
| `/api/checkout` | fonction | Création de session Stripe |
| `/api/stripe/webhook` | fonction | Commande + Printful |
| `/api/printful/webhook` | fonction | Suivi d'expédition |
| `/api/newsletter` | fonction | Inscription |
| `/api/account/export` · `/delete` | fonctions | RGPD |
| `/sitemap.xml` · `/robots.txt` · `/manifest.webmanifest` | générés | SEO |

---

## 4. Design system

Tout est piloté par des variables CSS (`src/app/globals.css`) exposées à Tailwind (`tailwind.config.ts`).

```
--base --ink --muted --line --card --cta --cta-fg --detail --link --danger
```

- **Palettes** : `court` (défaut), `royal`, `chrome`, `gold`, `chalk`, chacune en clair et sombre via `html[data-palette]` + `.dark`.
- **Typo** : `--font-display` (Anton), `--font-sans` (Inter), `--font-serif` (Instrument Serif).
- **Classes utilitaires** : `.wrap`, `.eyebrow`, `.display`, `.serif`, `.rule`, `.num`, `.tag`, `.field`, `.link-line`, `.media`, `.court-grid`.
- **Thème utilisateur** : `next-themes` pour le mode, `data-palette` pour la palette, variables inline pour l'accent custom. Choix mémorisé en localStorage et, si connecté, dans `user_preferences`.
- **Accessibilité** : accent refusé sous 3:1 de contraste avec le fond ; texte des boutons choisi automatiquement (≥ 4,5:1).

---

## 5. Catalogue et variantes

`src/lib/catalog.ts` est la source de vérité :

```ts
Product { slug, code, name, tagline, category, priceCents, description,
          colors[], sizes[], details[], material, care[], sizeGuide? }
```

- Chaque couleur porte ses images.
- Le SKU est déterministe : `HH-<CODE>-<COULEUR>-<TAILLE>` (ex. `HH-TEE-BLK-M`).
- `allVariants()` et `getVariant(sku)` alimentent Stripe et Printful.

**Ajouter un produit :**
1. Ajouter l'entrée dans `PRODUCTS`.
2. Déposer les images dans `public/products/`.
3. Ajouter les variantes dans la table `variants` Supabase (`supabase/schema.sql`).
4. Renseigner `printful_sync_variant_id` pour chaque SKU.
5. Vérifier `/product/<slug>` et un achat test.

---

## 6. Paiement et production

1. Le panier envoie `{ items: [{ sku, qty }] }` à `/api/checkout`.
2. Le serveur valide avec Zod, retrouve les variantes, calcule le sous-total et la livraison.
3. Stripe Checkout est créé (adresse, téléphone, promotion, pays autorisés).
4. `checkout.session.completed` → `/api/stripe/webhook` :
   - vérifie la signature,
   - crée la commande Supabase (une seule fois par session Stripe),
   - envoie la commande à Printful (`PRINTFUL_AUTO_CONFIRM=false` = brouillon).
5. Printful expédie → `/api/printful/webhook` met à jour le suivi.
6. Le client retrouve tout dans `/account`.

---

## 7. Sécurité

- Clés serveur uniquement dans des variables non `NEXT_PUBLIC_`.
- Webhooks signés et idempotents.
- Validation Zod de toutes les entrées.
- RLS Supabase : chaque utilisateur ne lit que ses données.
- Headers de sécurité dans `next.config.mjs`.
- Pas de HTML utilisateur injecté.

---

## 8. Performance et SEO

- Pages produit générées en SSG, images Next/Image en AVIF/WebP.
- Polices `next/font` (auto-hébergées au build).
- Métadonnées, canonical, Open Graph, Twitter, JSON-LD Organization + Product.
- Sitemap et robots générés.
- Animations coupées avec `prefers-reduced-motion`.
- Objectif : LCP < 2,5 s sur mobile 4G, CLS < 0,1.

---

## 9. Décisions prises dans cette version

- **Mode clair par défaut** : plus vendeur, plus lisible, plus proche des références.
- **Palettes réduites de 6 à 5**, identité resserrée.
- **Caveat remplacé par Instrument Serif** : plus éditorial, moins « fait main ».
- **`opengraph-image.tsx` retiré** : il cassait le build dans un chemin contenant des espaces. Remplacé par une image OG statique via les métadonnées. Restaurable sur Vercel si souhaité.
- **Prix, panier et intégrations inchangés** : la refonte est front et narration, pas une réécriture du commerce.
