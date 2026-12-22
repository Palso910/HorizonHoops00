# Branchement des comptes (mode test)

> Objectif : passer du site vitrine au site qui encaisse et expédie, sans rien mettre en live avant les tests.
> **Ne colle jamais une clé secrète dans le chat.** Mets-la dans `.env.local` ou dans Vercel → Environment Variables.

Les onglets ouverts dans ton navigateur :
- **Supabase** → création du projet
- **Stripe** → connexion puis clés de test
- **Printful** → connexion puis token API

---

## 1. Supabase

1. Crée une organisation + un projet (région Europe, ex. Frankfurt).
2. Dans **SQL Editor**, exécute tout `supabase/schema.sql`.
3. **Authentication → URL Configuration** :
   - Site URL : `https://horizonhoops.vercel.app`
   - Redirect URLs : `https://horizonhoops.vercel.app/account`, `.../account/reset`, et les mêmes en `http://localhost:3000`.
4. **Project Settings → API** : récupère
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (serveur uniquement)

Ce que ça active : comptes, commandes, favoris, préférences, Horizon Club, export/suppression RGPD.

---

## 2. Stripe (mode test)

1. Connecte-toi, reste en **Test mode**.
2. **Developers → API keys** :
   - `STRIPE_SECRET_KEY` = `sk_test_...`
   - clé publique = `pk_test_...` (pas nécessaire aujourd'hui, le checkout est serveur)
3. **Developers → Webhooks → Add endpoint** :
   - URL : `https://horizonhoops.vercel.app/api/stripe/webhook`
   - Événement : `checkout.session.completed`
   - `STRIPE_WEBHOOK_SECRET` = `whsec_...`
4. En local, pour tester le webhook :
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
5. Carte de test : `4242 4242 4242 4242`, date future, CVC au choix.

Ce que ça active : paiement, commande dans Supabase, déblocage des packs/badges.

---

## 3. Printful

1. Connecte-toi, crée une boutique **Manual order / API**.
2. Crée les 3 produits du Drop 0 (tee, hoodie, sac) avec les designs.
3. Récupère le **token API** (`PRINTFUL_API_TOKEN`) et l'ID de boutique (`PRINTFUL_STORE_ID`).
4. Pour chaque variante, récupère le `sync_variant_id` :
   ```
   GET /store/products/{id}
   ```
   puis :
   ```sql
   update public.variants
   set printful_sync_variant_id = 123456789
   where sku = 'HH-TEE-BLK-M';
   ```
5. Webhook de suivi : `https://horizonhoops.vercel.app/api/printful/webhook?token=<PRINTFUL_WEBHOOK_TOKEN>`
   pour `package_shipped`, `order_failed`, `order_canceled`.
6. Garde `PRINTFUL_AUTO_CONFIRM=false` pendant les tests (commande en brouillon, rien n'est produit ni facturé).

Les SKU suivent : `HH-<PRODUIT>-<COULEUR>-<TAILLE>` (`TEE`, `HOD`, `BAG`).

---

## 4. Variables à remplir

Dans `.env.local` (local) puis dans Vercel :

```env
NEXT_PUBLIC_SITE_URL=https://horizonhoops.vercel.app
NEXT_PUBLIC_CONTACT_EMAIL=...

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

PRINTFUL_API_TOKEN=
PRINTFUL_STORE_ID=
PRINTFUL_AUTO_CONFIRM=false
PRINTFUL_WEBHOOK_TOKEN=
```

Après chaque ajout de variable sur Vercel : **Redeploy**.

---

## 5. Ordre de test recommandé

1. Supabase d'abord (compte + base).
2. Stripe ensuite (paiement test).
3. Printful en dernier (`PRINTFUL_AUTO_CONFIRM=false`).
4. Une commande test complète :
   - ajout au panier,
   - paiement `4242…`,
   - commande visible dans Supabase,
   - brouillon Printful créé,
   - packs/badges débloqués dans `/account` → Horizon Club.
5. Seulement après : passer en clés live, `PRINTFUL_AUTO_CONFIRM=true`, et refaire un test à 1 € si possible.
