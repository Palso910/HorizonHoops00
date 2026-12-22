# Horizon Hoops

> Streetwear indépendant né à Paris, inspiré du basket.
> **Beyond the Court.** · Drop 0 « Rise Above — Vol. 01 »

Site e-commerce de la maison Horizon Hoops : Next.js 14, Tailwind, Supabase, Stripe Checkout et Printful.

---

## Démarrage

```bash
npm install
cp .env.example .env.local   # remplir les clés
npm run dev                 # http://localhost:3000
```

Sur Windows, si PowerShell bloque npm : `npm.cmd run dev`.

```bash
npm run typecheck
npm run build
```

Sans Supabase/Stripe configurés, le site s'affiche : home, shop, fiches produit, panier, thèmes. Les comptes, le paiement et la newsletter nécessitent les clés.

---

## Documentation

| Document | Contenu |
|---|---|
| [`docs/00-ANALYSE.md`](docs/00-ANALYSE.md) | Analyse de l'ancien site, des références, positionnement et direction artistique |
| [`docs/01-ASSETS-A-FOURNIR.md`](docs/01-ASSETS-A-FOURNIR.md) | Liste complète des assets à fournir (images, designs, logos, éléments custom) |
| [`docs/02-ARCHITECTURE.md`](docs/02-ARCHITECTURE.md) | Architecture, routes, design system, sécurité, décisions |
| [`docs/03-DEPLOIEMENT-VERCEL.md`](docs/03-DEPLOIEMENT-VERCEL.md) | Déploiement Vercel et branchement Stripe / Supabase / Printful |
| [`docs/04-BRANCHEMENT-COMPTES.md`](docs/04-BRANCHEMENT-COMPTES.md) | Pas-à-pas comptes et clés en mode test |

---

## Direction artistique

**« Court Paper »** — papier os, encre, terre cuite.

- Os `#EFEAE0` · Encre `#0C0C0A` · Terre cuite `#D6441E`
- Anton (display) · Inter (texte) · Instrument Serif (émotion)
- Lignes de demi-terrain, index numérotés, contraste plein/vide
- 5 palettes, mode jour/nuit, accent personnalisé contrôlé en contraste

---

## Stack

Next.js 14 (App Router) · TypeScript strict · Tailwind · Radix · Zustand · Framer Motion · Supabase · Stripe Checkout · Printful.

Flux commerce : `Stripe checkout.session.completed` → `/api/stripe/webhook` → commande Supabase → Printful → `/api/printful/webhook` (suivi) → compte client.

---

## Structure

```
src/app          pages + routes API
src/components   UI (header, footer, produit, panier, thèmes…)
src/lib          catalogue, panier, thèmes, Stripe, Supabase, Printful
public/products  packshots produit
brand            logos SVG + designs source
supabase         schema.sql
docs             analyse, prompt, architecture, déploiement
```

---

## À personnaliser avant la mise en ligne

- `src/lib/site.ts` : infos légales (SIRET, adresse, médiateur), réseaux, email, livraison.
- `src/lib/catalog.ts` : textes, prix, tailles, images.
- `public/products/*.webp` : packshots définitifs.
- Pages `src/app/legal/*` : brouillons à relire.
- Variables d'environnement (voir `.env.example`).

---

© Horizon Hoops, Paris.
