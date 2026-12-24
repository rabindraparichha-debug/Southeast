-- G1 (docs/GROWTH.md, D-189): data for the public SEO pages (city page, area pages, price guide,
-- sitemap). One anon RPC, behind the marketplace flag like kitchen_directory / kitchen_profile.
--
-- It returns aggregates only: how many listed kitchens deliver to each area (the same rule as
-- kitchen_directory: active, has a location, the area centre inside the kitchen's own service radius),
-- the lowest price there, the diets and meals on offer, the five nearest areas (for internal links),
-- and price statistics per diet and meals across all listed kitchens. Never a kitchen's location, phone,
-- address or id: home kitchens are people's homes.

create or replace function public.marketplace_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  perform private.require_feature('marketplace');
  return (
    with k as (
      select k.id, k.lat, k.lng, k.service_radius_km
      from public.kitchens k
      where k.status = 'active' and k.lat is not null and k.lng is not null
    ),
    p as (
      select p.kitchen_id, p.diet, p.price_per_meal_paise,
             cardinality(p.slots) * cardinality(p.days_of_week) as meals_per_week,
             array_to_string(array(select s from unnest(p.slots) s order by s), '+') as meals
      from public.plans p
      join k on k.id = p.kitchen_id
      where p.active
    ),
    ak as (
      select a.id as area_id, k.id as kitchen_id
      from public.areas a
      join k on private.km_between(k.lat, k.lng, a.lat, a.lng) <= k.service_radius_km
    ),
    area_rows as (
      select a.name, a.city,
        (select count(*) from ak where ak.area_id = a.id)::integer as kitchens,
        (select min(p.price_per_meal_paise) from ak join p on p.kitchen_id = ak.kitchen_id where ak.area_id = a.id) as from_price_paise,
        (select coalesce(jsonb_agg(d.diet order by d.diet), '[]'::jsonb) from (
           select distinct p.diet from ak join p on p.kitchen_id = ak.kitchen_id where ak.area_id = a.id) d) as diets,
        (select coalesce(jsonb_agg(m.meals order by case m.meals when 'lunch' then 0 when 'dinner' then 1 else 2 end, m.meals), '[]'::jsonb) from (
           select distinct p.meals from ak join p on p.kitchen_id = ak.kitchen_id where ak.area_id = a.id) m) as meals,
        (select coalesce(jsonb_agg(n.name order by n.km, n.name), '[]'::jsonb) from (
           select b.name, private.km_between(a.lat, a.lng, b.lat, b.lng) as km
           from public.areas b
           where b.id <> a.id and b.city = a.city
           order by 2, 1
           limit 5) n) as nearby
      from public.areas a
    ),
    price_rows as (
      select p.diet, p.meals,
        count(distinct p.kitchen_id)::integer as kitchens,
        count(*)::integer as plans,
        min(p.price_per_meal_paise) as min_paise,
        round(percentile_cont(0.5) within group (order by p.price_per_meal_paise))::integer as median_paise,
        max(p.price_per_meal_paise) as max_paise,
        round(percentile_cont(0.5) within group (order by p.meals_per_week))::integer as median_meals_per_week
      from p
      group by p.diet, p.meals
    )
    select jsonb_build_object(
      'kitchens', (select count(*) from k)::integer,
      'areas', (select coalesce(jsonb_agg(jsonb_build_object(
                  'name', r.name, 'city', r.city, 'kitchens', r.kitchens,
                  'from_price_paise', r.from_price_paise, 'diets', r.diets, 'meals', r.meals, 'nearby', r.nearby)
                  order by r.name), '[]'::jsonb) from area_rows r),
      'prices', (select coalesce(jsonb_agg(to_jsonb(x) order by x.diet, x.meals), '[]'::jsonb) from price_rows x),
      'as_of', private.now()
    )
  );
end;
$$;

revoke execute on function public.marketplace_overview() from public;
grant execute on function public.marketplace_overview() to anon, authenticated;
