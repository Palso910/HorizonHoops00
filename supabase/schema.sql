-- HORIZON HOOPS : schéma Supabase. À coller dans SQL Editor puis "Run".
create extension if not exists pgcrypto;

-- ============ Tables ============
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  palette text not null default 'court-night' check (palette in ('court-night','chrome','royal','gold-rush','clean','sunset')),
  mode text not null default 'system' check (mode in ('light','dark','system')),
  accent text check (accent is null or accent ~ '^#[0-9a-fA-F]{6}$'),
  updated_at timestamptz not null default now()
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text,
  full_name text not null,
  line1 text not null,
  line2 text,
  postal_code text not null,
  city text not null,
  country text not null default 'FR',
  phone text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.addresses (user_id);

create table public.products (
  slug text primary key,
  name text not null,
  category text,
  price_cents int not null check (price_cents > 0),
  active boolean not null default true,
  printful_product_id text
);

create table public.variants (
  sku text primary key,
  product_slug text not null references public.products(slug) on delete cascade,
  color text,
  size text,
  printful_sync_variant_id bigint,
  active boolean not null default true
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text,
  stripe_session_id text not null unique,          -- idempotence : une commande par session Stripe
  stripe_payment_intent text,
  status text not null default 'paid' check (status in ('paid','in_production','shipped','delivered','canceled','failed')),
  amount_total int not null,
  shipping_amount int not null default 0,
  currency text not null default 'eur',
  shipping_address jsonb,
  printful_order_id bigint,
  tracking_number text,
  tracking_url text,
  fulfillment_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.orders (user_id, created_at desc);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  sku text not null,
  name text not null,
  color text,
  size text,
  quantity int not null check (quantity > 0),
  unit_amount int not null
);
create index on public.order_items (order_id);

create table public.wishlist (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, product_slug)
);

create table public.newsletter (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text,
  consent_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

-- ============ Création auto du profil + préférences à l'inscription ============
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data ->> 'full_name') on conflict do nothing;
  insert into public.user_preferences (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- ============ Row Level Security ============
alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.addresses enable row level security;
alter table public.products enable row level security;
alter table public.variants enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.wishlist enable row level security;
alter table public.newsletter enable row level security;   -- aucune policy : accès service_role uniquement

create policy "profil : lecture perso" on public.profiles for select using (id = auth.uid());
create policy "profil : maj perso" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "prefs : lecture perso" on public.user_preferences for select using (user_id = auth.uid());
create policy "prefs : création perso" on public.user_preferences for insert with check (user_id = auth.uid());
create policy "prefs : maj perso" on public.user_preferences for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "adresses : accès perso" on public.addresses for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "favoris : accès perso" on public.wishlist for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "produits : lecture publique" on public.products for select using (active);
create policy "variantes : lecture publique" on public.variants for select using (active);

-- Commandes : lecture seule côté client. Écriture uniquement via service_role (webhook).
create policy "commandes : lecture perso" on public.orders for select using (user_id = auth.uid());
create policy "lignes : lecture perso" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

-- Les clients ne doivent jamais voir les IDs Printful.
revoke select (printful_sync_variant_id) on public.variants from anon, authenticated;

-- Produits
insert into public.products (slug, name, category, price_cents) values
  ('rise-above-tee', 'T-shirt Rise Above', 'hauts', 3200),
  ('beyond-the-court-hoodie', 'Hoodie zippé Beyond the Court', 'hauts', 6900),
  ('carry-the-game-tote', 'Sac Carry the Game', 'sacs', 2000)
on conflict (slug) do update set name=excluded.name, category=excluded.category, price_cents=excluded.price_cents;

-- Variantes (printful_sync_variant_id à renseigner après création des produits dans Printful)
insert into public.variants (sku, product_slug, color, size) values
  ('HH-TEE-BLK-S', 'rise-above-tee', 'Noir chiné', 'S'),
  ('HH-TEE-BLK-M', 'rise-above-tee', 'Noir chiné', 'M'),
  ('HH-TEE-BLK-L', 'rise-above-tee', 'Noir chiné', 'L'),
  ('HH-TEE-BLK-XL', 'rise-above-tee', 'Noir chiné', 'XL'),
  ('HH-TEE-WHT-S', 'rise-above-tee', 'Blanc', 'S'),
  ('HH-TEE-WHT-M', 'rise-above-tee', 'Blanc', 'M'),
  ('HH-TEE-WHT-L', 'rise-above-tee', 'Blanc', 'L'),
  ('HH-TEE-WHT-XL', 'rise-above-tee', 'Blanc', 'XL'),
  ('HH-HOD-BLK-S', 'beyond-the-court-hoodie', 'Noir', 'S'),
  ('HH-HOD-BLK-M', 'beyond-the-court-hoodie', 'Noir', 'M'),
  ('HH-HOD-BLK-L', 'beyond-the-court-hoodie', 'Noir', 'L'),
  ('HH-HOD-BLK-XL', 'beyond-the-court-hoodie', 'Noir', 'XL'),
  ('HH-HOD-GRY-S', 'beyond-the-court-hoodie', 'Gris chiné', 'S'),
  ('HH-HOD-GRY-M', 'beyond-the-court-hoodie', 'Gris chiné', 'M'),
  ('HH-HOD-GRY-L', 'beyond-the-court-hoodie', 'Gris chiné', 'L'),
  ('HH-HOD-GRY-XL', 'beyond-the-court-hoodie', 'Gris chiné', 'XL'),
  ('HH-BAG-BLK-UNI', 'carry-the-game-tote', 'Noir', 'UNI'),
  ('HH-BAG-WHT-UNI', 'carry-the-game-tote', 'Blanc cassé', 'UNI')
on conflict (sku) do nothing;

-- Suivi public : r�f�rence courte des commandes
alter table public.orders add column if not exists public_ref text generated always as (left(id::text, 8)) stored;
create index if not exists orders_public_ref_idx on public.orders (public_ref);

