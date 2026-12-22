# Horizon Hoops — analyse de l'existant et direction

> Document de travail livré avec `horizon-hoop-final`.
> Sources analysées : dépôt GitHub `lvaldprimepa91-cyber/buildhorizonhoop` (commit `0ec5c5b`), site `horizonhoop.vercel.app`, et les références transmises.

---

## 1. Diagnostic du site actuel

### Ce qui tient déjà (le socle technique)

Le dépôt n'est pas un brouillon : c'est une base e-commerce Next.js 14 complète et sérieuse.

- **Next.js 14 App Router + TypeScript strict + Tailwind**, composants Radix (accordéon, drawer), Zustand pour le panier, Framer Motion.
- **Catalogue** centralisé (`src/lib/catalog.ts`) et **prix recalculés côté serveur** dans `/api/checkout` : un panier falsifié côté navigateur ne peut pas modifier un prix. C'est la bonne pratique.
- **Stripe Checkout** (livraison, pays, codes promo), webhook idempotent, commande Supabase, envoi Printful.
- **Supabase** : comptes, préférences, RLS, export et suppression RGPD.
- **Printful** : production à la commande, webhook de suivi.
- **Panier persistant**, thèmes (palette + accent personnalisé avec contrôle de contraste), curseur custom, bannière cookies, pages légales, sitemap, robots, manifest, JSON-LD.
- **Accessibilité** : focus visibles, `aria-*`, réduction des animations, alternatives de taille.

### Pourquoi le rendu paraît « faible » malgré ce socle

Le problème n'est pas le code : c'est la **direction artistique et la densité narrative**.

1. **Trop d'espace, trop peu d'histoire.** La home actuelle est un immense titre, un marquee et trois cartes produit. Une marque de streetwear vend une appartenance avant de vendre un tee.
2. **Typographie provisoire.** Anton + Inter + Caveat : le `Caveat` (écriture manuscrite) tire l'ensemble vers le « petit atelier » au lieu d'une maison urbaine et tranchante.
3. **Mode nuit par défaut, papier trop vide.** Une base noire sans photo ni texture donne une impression de template inachevé.
4. **Trois produits, rien autour.** Pas de manifeste incarné, pas de processus, pas de preuve, pas de FAQ visible, pas de récit Paris/basket.
5. **Les visuels sont des mockups Printful sur fond blanc.** Ils sont utiles, mais ce sont des images catalogue, pas des images de marque.
6. **La personnalisation (6 palettes, couleur libre) dilue l'identité.** Une marque forte commence par une palette signature, pas par un configurateur.
7. **Le mode `opengraph-image` dynamique casse le build dans un dossier contenant des espaces** (`Projet par défaut`). Il a été remplacé par une image OG statique (voir `docs/03-DEPLOIEMENT-VERCEL.md`).

### Ce que les références font bien

| Référence | Ce qu'on retient |
|---|---|
| **Finesse Mentality** | Épure noir/blanc, produit en héro, noms de pièces très courts, ton assuré, drops. |
| **Wave of Art** | Éditorial fort, communauté d'artistes, photos, serif + mono, récit du fondateur. |
| **12LUNES** | Fond clair, produits détourés, récit de marque long, blog/SEO, FAQ, preuve sociale. |
| **Trapstar London** | Énergie, logo omniprésent, merchandising de franchise, home-entertainment. |
| **NoClout** | (Page inaccessible au moment de l'analyse.) |

La bonne synthèse pour Horizon Hoops n'est pas de copier l'une d'elles : c'est de prendre **la rigueur produit de 12LUNES/Finesse**, **la chaleur éditoriale de Wave of Art**, et d'y injecter **un langage visuel de terrain de basket**.

---

## 2. Positionnement retenu

> **Horizon Hoops** : maison de streetwear indépendante née à Paris, inspirée du basket.
> Pas du merch. Une maison. Un uniforme pour ceux qui travaillent les heures que personne ne voit.

**Ton de voix** : sec, direct, jamais forcé. Des phrases courtes. Pas de faux luxe, pas de superlatifs vides. On parle de terrain, d'heures, de progression, de Paris.

**Signature** : « Beyond the Court. » / « Rise Above. » / « Le terrain n'est que le début. »

---

## 3. Direction artistique

- **Nom de direction** : *Court Paper*.
- **Base** : papier os `#EFEAE0`, encre `#0C0C0A`, terre cuite `#D6441E`.
- **Typographie** : Anton (titres massifs), Inter (texte), Instrument Serif italique (émotion, citations, prix éditorial).
- **Motif** : lignes de demi-terrain, cercles, arcs. Utilisés en filigrane, jamais en décoration gratuite.
- **Grille** : bordures franches, index numérotés, étiquettes uppercase, beaucoup de contraste entre plein et vide.
- **Photo** : grains, flash direct, nuit, terrain, silhouettes. Les mockups produit restent sur fond clair pour la lisibilité.
- **Principe** : un seul accent orange à la fois. Le noir et l'os font 90 % du travail.

---

## 4. Ce que contient la livraison

```
horizon-hoop-final/
├─ src/app/               pages + routes API
├─ src/components/        UI (header, footer, product cards, panier…)
├─ src/lib/               catalogue, panier, thèmes, Stripe, Supabase, Printful
├─ public/products/       packshots produit
├─ brand/                 logos SVG + designs source du Drop 0
├─ supabase/schema.sql    base + RLS + catalogue
├─ docs/                  cette analyse, prompt, architecture, déploiement
└─ README.md
```

Refonte réalisée :

- Nouveau design system CSS (palettes, typographie, textures, marquee, grille terrain).
- Header avec bandeau défilant, navigation active, panier chiffré, menu mobile.
- Home entièrement restructurée : héro éditorial, Drop 0, manifeste sombre, processus, engagements, FAQ, newsletter.
- Shop éditorial avec ancres par catégorie et bannière de fin de drop.
- Fiche produit enrichie (fil d'Ariane, bénéfices, galerie, guide des tailles, produits liés).
- Page À propos narrative.
- Footer « maison » avec wordmark géant, newsletter et colonnes.
- Mode clair par défaut ; thèmes resserrés à 5 palettes.
- Build de production vérifié.

---

## 5. Ce qui reste à améliorer (par ordre d'impact)

1. **Photos de marque** : 8 à 12 images de campagne (portées, terrain, nuit, détails). C'est le premier levier.
2. **Packshots HD** par couleur et par face, avec un fond homogène.
3. **Designs source vectoriels** (SVG/AI/PDF) pour les impressions et les déclinaisons.
4. **Preuve sociale** : avis clients, UGC, presse locale, compte Instagram actif.
5. **Contenu SEO** : journal de la marque, pages collection, guide des tailles, entretien des pièces.
6. **Informations légales réelles** : SIRET, adresse, médiateur, email de contact (voir `src/lib/site.ts`).
7. **Stripe / Supabase / Printful** : branchement final et test de bout en bout (voir `docs/03-DEPLOIEMENT-VERCEL.md`).
