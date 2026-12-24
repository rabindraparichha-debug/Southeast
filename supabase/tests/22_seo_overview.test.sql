-- G1 SEO pages (D-189): public.marketplace_overview(), the data behind the city page, area pages, price
-- guide and sitemap. Checks the marketplace gate, the delivery rule (same as kitchen_directory), the
-- price statistics, and that nothing but aggregates leaves the database (no kitchen location or id).
begin;
create extension if not exists pgtap with schema extensions;
select no_plan();

select set_config('app.now', '2026-12-24 10:00:00+05:30', true);
create temp table t (k text primary key, v jsonb);
grant select, insert, update on t to anon, authenticated;

-- ===========================================================================
-- Gate and grants
-- ===========================================================================
update public.platform_settings set enabled = false where key = any (private.phase_flag_keys());
select ok(has_function_privilege('anon', 'public.marketplace_overview()', 'execute')
          and has_function_privilege('authenticated', 'public.marketplace_overview()', 'execute'),
  'anyone may read the overview (public website)');
set local role anon;
select throws_ok($$ select public.marketplace_overview() $$, '22023', 'feature_disabled',
  'marketplace off: no overview (D-180)');
reset role;
update public.platform_settings set enabled = true where key = 'marketplace';

-- ===========================================================================
-- Setup: the seed kitchens unlisted; three areas in a test city; kitchens around them.
-- ===========================================================================
update public.kitchens set status = 'draft' where status = 'active';
insert into public.areas (name, city, lat, lng, aliases) values
  ('Seo Centre', 'Seo City', 19.8876, 86.0945, '{seo centre square}'),
  ('Seo Near', 'Seo City', 19.9000, 86.1000, '{}'),
  ('Seo Far', 'Seo City', 20.2000, 86.1000, '{}');
insert into auth.users (instance_id, id, aud, role, phone, phone_confirmed_at, created_at, updated_at) values
  ('00000000-0000-0000-0000-000000000000', 'e2200000-0000-4000-e000-000000000001', 'authenticated', 'authenticated', '919322000001', now(), now(), now());
insert into public.kitchens (id, name, slug, owner_id, lat, lng, service_radius_km, fssai_no, capacity_lunch, status, verified_at) values
  -- K1 and K2 deliver to Seo Centre; K3 is not listed; K4 is listed but too far from every test area.
  ('e2200000-0000-4000-e000-00000000000a', 'Seo One Kitchen', 'seo-one-kitchen', 'e2200000-0000-4000-e000-000000000001',
   19.8876, 86.0945, 5, '12026001009001', 30, 'active', now()),
  ('e2200000-0000-4000-e000-00000000000b', 'Seo Two Kitchen', 'seo-two-kitchen', 'e2200000-0000-4000-e000-000000000001',
   19.8900, 86.1000, 3, '12026001009002', 30, 'active', now()),
  ('e2200000-0000-4000-e000-00000000000c', 'Seo Draft Kitchen', 'seo-draft-kitchen', 'e2200000-0000-4000-e000-000000000001',
   19.8876, 86.0945, 5, null, 30, 'draft', null),
  ('e2200000-0000-4000-e000-00000000000d', 'Seo Distant Kitchen', 'seo-distant-kitchen', 'e2200000-0000-4000-e000-000000000001',
   21.5000, 86.9000, 3, '12026001009004', 30, 'active', now());
insert into public.plans (kitchen_id, name, slots, diet, days_of_week, price_per_meal_paise, active) values
  ('e2200000-0000-4000-e000-00000000000a', 'Veg Lunch', '{lunch}', 'veg', '{1,2,3,4,5,6}', 8000, true),
  ('e2200000-0000-4000-e000-00000000000a', 'Veg Both', '{dinner,lunch}', 'veg', '{1,2,3,4,5,6,7}', 7000, true),
  ('e2200000-0000-4000-e000-00000000000a', 'Old Nonveg Lunch', '{lunch}', 'nonveg', '{1,2,3,4,5,6}', 5000, false),
  ('e2200000-0000-4000-e000-00000000000b', 'Weekday Veg Lunch', '{lunch}', 'veg', '{1,2,3,4}', 6000, true),
  ('e2200000-0000-4000-e000-00000000000b', 'Nonveg Dinner', '{dinner}', 'nonveg', '{1,2,3,4,5,6}', 9000, true),
  ('e2200000-0000-4000-e000-00000000000c', 'Draft Veg Lunch', '{lunch}', 'veg', '{1,2,3,4,5,6}', 1000, true),
  ('e2200000-0000-4000-e000-00000000000d', 'Distant Jain Lunch', '{lunch}', 'jain', '{1,2,3,4,5,6}', 7500, true);

set local role anon;
insert into t select 'o', public.marketplace_overview();
reset role;

-- ===========================================================================
-- Kitchens and areas
-- ===========================================================================
select is((select (v ->> 'kitchens')::int from t where k = 'o'), 3, 'counts listed kitchens with a location only (not the draft)');
select is((select a ->> 'kitchens' from t, jsonb_array_elements(v -> 'areas') a where k = 'o' and a ->> 'name' = 'Seo Centre'), '2',
  'an area counts the kitchens whose own radius reaches its centre');
select is((select a ->> 'kitchens' from t, jsonb_array_elements(v -> 'areas') a where k = 'o' and a ->> 'name' = 'Seo Far'), '0',
  'a far area has none');
select is((select a ->> 'from_price_paise' from t, jsonb_array_elements(v -> 'areas') a where k = 'o' and a ->> 'name' = 'Seo Far'), null,
  'and no price');
select is((select (a ->> 'from_price_paise')::int from t, jsonb_array_elements(v -> 'areas') a where k = 'o' and a ->> 'name' = 'Seo Centre'), 6000,
  'the lowest active plan price there (not the inactive 50.00 or the draft kitchen''s 10.00)');
select is((select a -> 'diets' from t, jsonb_array_elements(v -> 'areas') a where k = 'o' and a ->> 'name' = 'Seo Centre'), '["veg", "nonveg"]'::jsonb,
  'the diets on offer (the inactive nonveg lunch still counts nonveg through the active nonveg dinner)');
select is((select a -> 'meals' from t, jsonb_array_elements(v -> 'areas') a where k = 'o' and a ->> 'name' = 'Seo Centre'),
  '["lunch", "dinner", "lunch+dinner"]'::jsonb, 'the meals on offer: lunch, dinner, then both (lunch before dinner within a plan)');
select is((select a -> 'nearby' from t, jsonb_array_elements(v -> 'areas') a where k = 'o' and a ->> 'name' = 'Seo Centre'),
  '["Seo Near", "Seo Far"]'::jsonb, 'nearby areas: same city only, nearest first, never itself');
select is((select count(*) from t, jsonb_array_elements(v -> 'areas') a where k = 'o'), (select count(*) from public.areas),
  'every area is listed, also those without kitchens (the page decides what to index)');

-- ===========================================================================
-- Prices
-- ===========================================================================
select is((select x from t, jsonb_array_elements(v -> 'prices') x where k = 'o' and x ->> 'diet' = 'veg' and x ->> 'meals' = 'lunch'),
  '{"diet": "veg", "meals": "lunch", "kitchens": 2, "plans": 2, "min_paise": 6000, "median_paise": 7000, "max_paise": 8000,
    "median_meals_per_week": 5}'::jsonb,
  'veg lunch: two kitchens, 60.00 – 80.00, median 70.00, median 5 meals a week (6 and 4)');
select is((select x from t, jsonb_array_elements(v -> 'prices') x where k = 'o' and x ->> 'diet' = 'veg' and x ->> 'meals' = 'lunch+dinner'),
  '{"diet": "veg", "meals": "lunch+dinner", "kitchens": 1, "plans": 1, "min_paise": 7000, "median_paise": 7000, "max_paise": 7000,
    "median_meals_per_week": 14}'::jsonb,
  'a plan stored as {dinner,lunch} is the lunch+dinner group, 14 meals a week');
select is((select count(*) from t, jsonb_array_elements(v -> 'prices') x where k = 'o' and x ->> 'diet' = 'nonveg' and x ->> 'meals' = 'lunch'),
  0::bigint, 'inactive plans are left out');
select is((select (x ->> 'min_paise')::int from t, jsonb_array_elements(v -> 'prices') x where k = 'o' and x ->> 'diet' = 'jain'), 7500,
  'a listed kitchen outside every area still counts in the city prices');
select is((select count(*) from t, jsonb_array_elements(v -> 'prices') x where k = 'o'), 4::bigint,
  'four groups: veg lunch, veg lunch+dinner, nonveg dinner, jain lunch');

-- ===========================================================================
-- Nothing but aggregates
-- ===========================================================================
select is((select array_agg(x order by x) from t, jsonb_object_keys(v) x where k = 'o'), array['areas', 'as_of', 'kitchens', 'prices'],
  'top-level keys');
select is((select array_agg(distinct x order by x) from t, jsonb_array_elements(v -> 'areas') a, jsonb_object_keys(a) x where k = 'o'),
  array['city', 'diets', 'from_price_paise', 'kitchens', 'meals', 'name', 'nearby'],
  'area keys: no kitchen names, ids or locations');
select is((select array_agg(distinct x order by x) from t, jsonb_array_elements(v -> 'prices') a, jsonb_object_keys(a) x where k = 'o'),
  array['diet', 'kitchens', 'max_paise', 'meals', 'median_meals_per_week', 'median_paise', 'min_paise', 'plans'],
  'price keys: statistics only');
select ok((select v::text from t where k = 'o') !~ '(e2200000|19\.88|86\.09|Seo One|seo-one)',
  'no kitchen id, coordinates, name or slug anywhere in the answer');

select * from finish();
rollback;
