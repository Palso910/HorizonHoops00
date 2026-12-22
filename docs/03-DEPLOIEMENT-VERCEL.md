# Déploiement Vercel + branchement Stripe / Supabase / Printful

> Objectif : mettre `horizon-hoop-final` en ligne sur Vercel, puis activer le commerce sans rien casser.

---

## 0. Pré-requis

- Node.js 20+ (testé avec Node 26 et npm 11).
- Un compte Vercel, GitHub, Stripe, Supabase, Printful.
- Sur Windows, si PowerShell bloque `npm` (`npm.ps1 ne peut pas être chargé`), utilise `npm.cmd` :
  ```powershell
  npm.cmd install
  npm.cmd run dev
  ```

---

## 1. Lancer en local

```bash
cd horizon-hoop-final
npm install
cp .env.example .env.local     # puis remplir les clés
npm run dev                    # http://localhost:3000
```

Sans clés, le site s'affiche (home, shop, fiches, panier, thèmes). Le paiement, les comptes et la newsletter nécessitent les clés.

Vérifications :

```bash
npm run typecheck
npm run build
```

> Note : le build a été validé. Le projet contient un chemin avec espaces (`Projet par défaut`) ; c'est pour cette raison que l'ancienne route `opengraph-image.tsx` (qui plantait avec `Invalid URL` dans ce cas) a été remplacée par une image OG statique. Sur Vercel, tu peux la restaurer si tu veux une OG dynamique.

---

## 2. Mettre sur GitHub puis Vercel

```bash
git init
git add .
git commit -m "Horizon Hoops — refonte Court Paper"
git branch -M main
git remote add origin https://github.com/<ton-compte>/horizon-hoop-final.git
git push -u origin main
```

Sur Vercel :

1. **Add New → Project → Import** le dépôt.
2. Framework détecté : **Next.js**. Ne change rien au build.
3. Ajoute les variables d'environnement (section 3) avant de déployer.
4. **Deploy**.
5. Vérifie l'URL `*.vercel.app`, puis branche le domaine.

---

## 3. Variables d'environnement

À mettre dans **Vercel → Settings → Environment Variables** (et dans `.env.local` en local).

```env
NEXT_PUBLIC_SITE_URL=https://ton-domaine.fr
NEXT_PUBLIC_CONTACT_EMAIL=contact@ton-domaine.fr

NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...        # SECRET serveur

STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...

PRINTFUL_API_TOKEN=...
PRINTFUL_STORE_ID=...
PRINTFUL_AUTO_CONFIRM=false
PRINTFUL_WEBHOOK_TOKEN=...
```

Règles :

- `NEXT_PUBLIC_SITE_URL` doit être l'URL **finale** (sans slash final) en production.
- `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `PRINTFUL_API_TOKEN` ne doivent **jamais** être préfixées `NEXT_PUBLIC_`.
- Après un changement de variable : redéploie.

---

## 4. Supabase (comptes + commandes + newsletter)

1. Crée un projet sur [supabase.com](https://supabase.com).
2. **SQL Editor** → colle `supabase/schema.sql` → **Run**. Cela crée les tables, les politiques RLS, le trigger et le catalogue.
3. **Authentication → URL Configuration** :
   - Site URL : `https://ton-domaine.fr`
   - Redirect URLs : `https://ton-domaine.fr/account`, `https://ton-domaine.fr/account/reset`, plus les mêmes en `http://localhost:3000`.
4. (Optionnel) **Authentication → Providers → Google** pour la connexion Google.
5. Récupère `URL`, `anon key`, `service_role key` dans **Project Settings → API**.

---

## 5. Stripe (paiement)

1. Crée un compte Stripe, reste en **mode test** jusqu'à la validation.
2. **Developers → API keys** → copie la clé secrète.
3. En local : `stripe listen --forward-to localhost:3000/api/stripe/webhook` → copie le `whsec_...`.
4. En production : **Developers → Webhooks → Add endpoint**
   - URL : `https://ton-domaine.fr/api/stripe/webhook`
   - Événement : `checkout.session.completed`
   - Copie le secret de signature.
5. Carte de test : `4242 4242 4242 4242`, date future, CVC au choix.
6. Active les moyens de paiement voulus (CB, Apple Pay, Google Pay, Klarna… selon éligibilité).

---

## 6. Printful (production)

1. Crée une boutique **Manual order / API**.
2. Crée les produits du Drop 0 avec leurs designs.
3. Pour chaque variante, récupère le `sync_variant_id` :
   ```
   GET /store/products/{id}
   ```
   Puis mets à jour Supabase :
   ```sql
   update public.variants
   set printful_sync_variant_id = 123456789
   where sku = 'HH-TEE-BLK-M';
   ```
   Les SKU suivent `HH-<PRODUIT>-<COULEUR>-<TAILLE>`.
4. Renseigne `PRINTFUL_API_TOKEN` et `PRINTFUL_STORE_ID`.
5. Garde `PRINTFUL_AUTO_CONFIRM=false` pendant les tests : la commande part en **brouillon**, rien n'est facturé ni produit. Passe à `true` seulement après un test complet.
6. Webhook de suivi : `https://ton-domaine.fr/api/printful/webhook?token=<PRINTFUL_WEBHOOK_TOKEN>` pour `package_shipped`, `order_failed`, `order_canceled`.

---

## 7. Domaine et DNS

1. Vercel → **Settings → Domains → Add** → `ton-domaine.fr` et `www.ton-domaine.fr`.
2. Chez le registrar : `A` vers l'IP Vercel pour le domaine racine, `CNAME` vers `cname.vercel-dns.com` pour `www` (Vercel affiche les valeurs exactes).
3. Attends la propagation, puis remets `NEXT_PUBLIC_SITE_URL` avec le domaine final et redéploie.
4. Évite les deux domaines actifs : redirige `www` vers le domaine racine (ou l'inverse) dans Vercel.

---

## 8. Checklist de test avant d'ouvrir

- [ ] Home, shop, les 3 fiches produit, about, legal : OK mobile + desktop.
- [ ] Changer couleur et taille → panier → quantité → suppression.
- [ ] Paiement test complet (`4242…`) → retour `/checkout/success`.
- [ ] Commande visible dans Supabase.
- [ ] Commande créée chez Printful en brouillon.
- [ ] Webhook Stripe rejoué : pas de doublon.
- [ ] Compte : inscription, connexion, reset, export RGPD, suppression.
- [ ] Newsletter : inscription + doublon + consentement obligatoire.
- [ ] Thème : mode jour/nuit, palette, accent, persistance après rechargement.
- [ ] 404, sitemap, robots, manifest.
- [ ] Lighthouse mobile : Performance > 85, Accessibilité > 95, SEO > 95.
- [ ] Mentions légales complétées (`src/lib/site.ts`) : nom, SIRET, adresse, médiateur, email.
- [ ] Images et textes produits définitifs.
- [ ] `PRINTFUL_AUTO_CONFIRM=true` seulement après validation.

---

## 9. Après le lancement

- Active les alertes Vercel (erreurs, déploiements) et Stripe.
- Sauvegarde Supabase (backup quotidien).
- Mets en place un email transactionnel (Resend, Postmark…) pour les confirmations.
- Ajoute des avis clients réels quand tu en as.
- Fais évoluer le catalogue via Supabase quand tu auras plus de produits, sans réécrire le front.

---

## 10. Dépannage

| Problème | Cause probable | Solution |
|---|---|---|
| `npm.ps1 cannot be loaded` | Politique PowerShell | Utiliser `npm.cmd` |
| Build `Invalid URL` sur `/opengraph-image` | Chemin du projet avec espaces | Déjà corrigé (OG statique) |
| `STRIPE_SECRET_KEY manquant` | Variable absente | Ajouter dans `.env.local` ou Vercel |
| Checkout 500 | Clé Stripe / URL site incorrecte | Vérifier `NEXT_PUBLIC_SITE_URL` et la clé |
| Compte impossible | Redirect URLs Supabase | Ajouter l'URL exacte du domaine |
| Commande sans Printful | SKU non mappé | Renseigner `printful_sync_variant_id` |
| Images cassées | Nom de fichier différent | Respecter `public/products/<nom>.webp` |
