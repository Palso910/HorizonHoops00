# Horizon Hoops — site

Next.js 14 (App Router) · TypeScript strict · Tailwind · Radix (shadcn-style) · Zustand · Framer Motion · Supabase · Stripe Checkout · Printful.

Flux : `Stripe checkout.session.completed` → `/api/stripe/webhook` → commande Supabase → Printful → `/api/printful/webhook` (suivi) → compte client.

## 1. Lancer en local
```bash
npm install
cp .env.example .env.local      # puis remplir les clés
npm run dev                     # http://localhost:3000
```
Sans Supabase/Stripe configurés, le site s'affiche (panier, thèmes, pages). Comptes, paiement et newsletter demandent les clés.

## 2. Supabase
1. Crée un projet. Dans **SQL Editor**, colle et exécute `supabase/schema.sql` (tables, RLS, trigger, catalogue).
2. **Authentication > URL Configuration** : Site URL = ton domaine ; Redirect URLs = `https://ton-domaine/account` et `https://ton-domaine/account/reset` (+ les mêmes en `http://localhost:3000`).
3. Google (optionnel) : **Authentication > Providers > Google**.
4. Copie `URL`, `anon key` et `service_role key` dans `.env.local`. La `service_role` ne va JAMAIS dans une variable `NEXT_PUBLIC_`.

## 3. Printful
1. Crée une boutique **Manual order / API**, puis les 3 produits avec leurs designs.
2. Pour chaque variante, récupère son `sync_variant_id` (API `GET /store/products/{id}`) et renseigne-le :
   `update public.variants set printful_sync_variant_id = 123456789 where sku = 'HH-TEE-BLK-M';`
   Les SKU sont dans `schema.sql` (`HH-<PRODUIT>-<COULEUR>-<TAILLE>`).
3. Token API dans `PRINTFUL_API_TOKEN`. Garde `PRINTFUL_AUTO_CONFIRM=false` pendant les tests : la commande arrive en brouillon chez Printful, rien n'est facturé ni produit. Passe à `true` seulement après un test complet.
4. Webhook suivi : enregistre `https://ton-domaine/api/printful/webhook?token=<PRINTFUL_WEBHOOK_TOKEN>` pour `package_shipped`, `order_failed`, `order_canceled`.

## 4. Stripe
- Local : `stripe listen --forward-to localhost:3000/api/stripe/webhook` → copie le `whsec_...` dans `STRIPE_WEBHOOK_SECRET`.
- Production : crée un endpoint `https://ton-domaine/api/stripe/webhook` sur l'événement `checkout.session.completed`.
- Carte de test : `4242 4242 4242 4242`, date future, CVC au choix.
- Idempotence : une commande par session Stripe (colonne unique) ; un rejeu du webhook ne recrée ni la commande ni l'envoi Printful.

## 5. Déployer sur Vercel
Importe le dépôt, ajoute toutes les variables de `.env.example`, `NEXT_PUBLIC_SITE_URL` = ton domaine final. Puis mets à jour les URLs Supabase, Stripe et Printful.

## 6. À personnaliser avant d'ouvrir
- `src/lib/site.ts` : infos légales (SIRET, adresse, médiateur), réseaux, frais de livraison.
- `src/lib/catalog.ts` : textes, prix, tailles. **Les prix viennent du serveur** : change-les ici ET dans la table `products`.
- `public/products/*.webp` : mockups actuels = anciens designs. Remplace-les par les mockups du nouveau design (même nom de fichier).
- Guide des tailles du hoodie et compositions des matières : à confirmer sur les fiches Printful.
- Pages `src/app/legal/*` : brouillons à faire relire avant la mise en ligne.

## Structure
```
src/app            pages + routes API (checkout, webhooks, newsletter, RGPD)
src/components     UI (header, panier, fiche produit, thèmes, compte)
src/lib            catalogue, panier, thèmes, Stripe/Printful/Supabase
supabase/schema.sql
```

## Thèmes
6 palettes × jour/nuit en CSS (`src/app/globals.css`, variables RGB), choix mémorisé en localStorage et dans `user_preferences`. Accent personnalisé refusé sous 3:1 de contraste avec le fond ; couleur du texte des boutons choisie automatiquement (≥ 4,5:1).

## Notes
- Next 14 suit ton stack. Vérifie `npm audit` avant le lancement et prévois la montée vers une version supportée.
- Les polices (Anton, Inter, Caveat) sont provisoires jusqu'à l'étape typo signature.
