-- Mapping des variantes Printful vers les SKU Horizon Hoops
-- Boutique Printful : Horizon Hoop (19219430)
-- À exécuter dans Supabase → SQL Editor.

begin;

-- T-shirt Rise Above · Noir chiné
update public.variants set printful_sync_variant_id = 5736645917 where sku = 'HH-TEE-BLK-S';
update public.variants set printful_sync_variant_id = 5736645918 where sku = 'HH-TEE-BLK-M';
update public.variants set printful_sync_variant_id = 5736645919 where sku = 'HH-TEE-BLK-L';
update public.variants set printful_sync_variant_id = 5736645920 where sku = 'HH-TEE-BLK-XL';

-- T-shirt Rise Above · Blanc
update public.variants set printful_sync_variant_id = 5736650374 where sku = 'HH-TEE-WHT-S';
update public.variants set printful_sync_variant_id = 5736650375 where sku = 'HH-TEE-WHT-M';
update public.variants set printful_sync_variant_id = 5736650376 where sku = 'HH-TEE-WHT-L';
update public.variants set printful_sync_variant_id = 5736650377 where sku = 'HH-TEE-WHT-XL';

-- Hoodie Beyond the Court · Noir
update public.variants set printful_sync_variant_id = 5736642235 where sku = 'HH-HOD-BLK-S';
update public.variants set printful_sync_variant_id = 5736642237 where sku = 'HH-HOD-BLK-M';
update public.variants set printful_sync_variant_id = 5736642238 where sku = 'HH-HOD-BLK-L';
update public.variants set printful_sync_variant_id = 5736642240 where sku = 'HH-HOD-BLK-XL';

-- Hoodie Beyond the Court · Gris chiné
update public.variants set printful_sync_variant_id = 5736641901 where sku = 'HH-HOD-GRY-S';
update public.variants set printful_sync_variant_id = 5736641902 where sku = 'HH-HOD-GRY-M';
update public.variants set printful_sync_variant_id = 5736641903 where sku = 'HH-HOD-GRY-L';
update public.variants set printful_sync_variant_id = 5736641904 where sku = 'HH-HOD-GRY-XL';

-- Sac Carry the Game · Noir / Blanc cassé
update public.variants set printful_sync_variant_id = 5736632562 where sku = 'HH-BAG-BLK-UNI';
update public.variants set printful_sync_variant_id = 5736637157 where sku = 'HH-BAG-WHT-UNI';

commit;

-- Contrôle : aucune ligne ne doit rester avec printful_sync_variant_id à null.
select sku, printful_sync_variant_id
from public.variants
order by sku;
