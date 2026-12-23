-- Suivi de commande public (invités inclus)
-- Référence courte = 8 premiers caractères de l'UUID, affichée sur le reçu.
-- À exécuter dans Supabase → SQL Editor.

alter table public.orders
  add column if not exists public_ref text generated always as (left(id::text, 8)) stored;

create index if not exists orders_public_ref_idx on public.orders (public_ref);

-- Recharge le cache du schéma PostgREST (sinon la nouvelle colonne peut mettre un moment à être visible).
notify pgrst, 'reload schema';
