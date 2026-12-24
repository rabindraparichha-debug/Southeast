-- D-190 follow-up (2026-12-24): a kitchen that is not on the marketplace can still take trial
-- bookings through its own link.
--
-- Until now the own link (/k/<slug>?via=own) booked trials only for kitchens that take customers from
-- the platform (accepts_platform_leads): matching, the pick and the confirm link all required it.
-- kitchens.accepts_own_link_leads lets a kitchen take trial bookings through its own link and poster
-- only. The platform sends it nobody else, and those customers are its own (D-190).
--
--   * private.kitchen_takes_lead(kitchen, lead): the one rule. Platform customers need
--     accepts_platform_leads; the lead the kitchen's own link brought (leads.own_kitchen_id) also
--     books a kitchen with accepts_own_link_leads on. Taking platform customers keeps own-link
--     bookings on, as before.
--   * private.match_kitchens, lead_choose, lead_confirm and wa_lead_choose use it. wa_lead_choose now
--     also checks it at the pick (and that the kitchen is still listed), as lead_choose does: a
--     kitchen that switched bookings off after a lead was matched is not booked through WhatsApp.
--     Kitchen switching (p6) and the platform team's assignment are unchanged.
--   * kitchen_profile tells the page what each kind of visit can do: booking.platform for a plain
--     visit, booking.own_link for a visit through the own link, each 'open', 'full' (no space
--     tomorrow) or 'off'. 'accepting' is unchanged (platform bookings with space).
--   * An owner-only setting like the rest of the listing: a column grant, the kitchens_update policy
--     (exact owner list) and kitchens_audit.
-- Bodies are the latest ones (match_kitchens: 20261224000300; lead_choose: 20261130000500;
-- lead_confirm: 20261112000400; kitchen_profile: 20261112000100; wa_lead_choose: 20261101000100),
-- changed only where marked D-190.

alter table public.kitchens add column accepts_own_link_leads boolean not null default false;
comment on column public.kitchens.accepts_own_link_leads is
  'D-190: take trial bookings through the kitchen''s own link and poster without platform customers (accepts_platform_leads); owner-only setting.';
grant update (accepts_own_link_leads) on public.kitchens to authenticated;

-- Whether this lead may book this kitchen through the platform's website or WhatsApp. Never null:
-- the callers refuse on `not private.kitchen_takes_lead(...)`, which a null would let through.
create or replace function private.kitchen_takes_lead(p_kitchen public.kitchens, p_lead public.leads)
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(p_kitchen.accepts_platform_leads, false)
      or (coalesce(p_kitchen.accepts_own_link_leads, false) and coalesce(p_kitchen.id = p_lead.own_kitchen_id, false));
$$;

-- 1. Matching.
create or replace function private.match_kitchens(p_lead uuid, p_limit integer default 3)
returns table (kitchen_id uuid, kitchen_name text, slug text, distance_km numeric, plan_id uuid, plan_name text,
               price_per_meal_paise integer, rating numeric, reviews integer, spare integer, score numeric)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_l public.leads;
  v_from date;
begin
  select * into v_l from public.leads where id = p_lead;
  if v_l.id is null or not private.lead_is_qualified(v_l) then
    return;
  end if;
  v_from := greatest(coalesce(v_l.start_date, private.ist_today() + 1), private.ist_today() + 1);
  return query
  with cand as (
    select k.id, k.name, k.slug,
           round((extensions.st_distance(k.geo_point, v_l.geo_point) / 1000)::numeric, 2) as km,
           (select least(min(private.spare_capacity(k.id, sl, v_from)), 9999)
            from unnest(v_l.slots) sl) as free
    from public.kitchens k
    -- D-190: a kitchen that is not on the marketplace is offered only to the leads its own link brought.
    where k.status = 'active' and private.kitchen_takes_lead(k, v_l) and k.geo_point is not null
      and extensions.st_dwithin(k.geo_point, v_l.geo_point, k.service_radius_km * 1000)
  ), planned as (
    select c.*, p.id as pid, p.name as pname, p.price_per_meal_paise as price,
           row_number() over (partition by c.id order by
             p.slots = v_l.slots desc,   -- a lunch-only lead gets a lunch plan, not a lunch + dinner one
             case when v_l.budget_per_meal_paise is null then p.price_per_meal_paise
                  else abs(p.price_per_meal_paise - v_l.budget_per_meal_paise) end, p.price_per_meal_paise) as rn
    from cand c
    join public.plans p on p.kitchen_id = c.id and p.active
      and p.slots @> v_l.slots
      and (v_l.diet is null or p.diet = v_l.diet)
    where c.free >= 1
  ), scored as (
    select p.*, r.avg_rating, r.reviews as nrev, r.score as rscore,
           (0.6 * (r.score / 5.0)
            + 0.4 * case when v_l.budget_per_meal_paise is null then 1
                         else greatest(0, 1 - abs(p.price - v_l.budget_per_meal_paise)::numeric / v_l.budget_per_meal_paise) end
           )::numeric(6, 4) as total
    from planned p, lateral private.kitchen_rating(p.id) r
    where p.rn = 1
  )
  select s.id, s.name, s.slug, s.km, s.pid, s.pname, s.price, s.avg_rating, s.nrev, s.free, s.total
  from scored s
  -- D-190: the kitchen whose own link brought the lead comes first whenever it can take the lead, so
  -- a busy area's top 3 never leaves it out.
  order by (s.id is not distinct from v_l.own_kitchen_id) desc, s.total desc, s.km, s.name
  limit greatest(1, coalesce(p_limit, 3));
end;
$$;

-- 2. The website pick.
create or replace function public.lead_choose(p_token text, p_kitchen uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_l public.leads;
  v_k public.kitchens;
  v_confirm text := translate(encode(extensions.gen_random_bytes(24), 'base64'), '+/=', '-_');
begin
  perform private.require_feature('marketplace');
  -- Merge (D-188): the pick is confirmed only through a WhatsApp message to the lead. While customer
  -- WhatsApp is off, wave 2's outbox gate cancels that message, so refuse before saying "sent".
  perform private.require_feature('customer_whatsapp');
  perform private.rate_limit('lead_choose_ip_hour', private.request_client_ip(), 20, interval '1 hour');
  select * into v_l from public.leads
  where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex')
    and token_expires_at > private.now()
  for update;
  if v_l.id is null then
    raise exception 'invalid_link' using errcode = '22023';
  end if;
  perform private.rate_limit('lead_choose_lead_hour', v_l.id::text, 5, interval '1 hour', 'too_many_requests');
  select * into v_k from public.kitchens where id = p_kitchen;
  -- D-190: a kitchen that is not on the marketplace takes only the leads its own link brought.
  if v_k.id is null or v_k.status <> 'active' or not private.kitchen_takes_lead(v_k, v_l)
     or not (case when private.lead_decided(v_l)
                  then exists (select 1 from private.match_kitchens(v_l.id, 3) m where m.kitchen_id = p_kitchen)
                  else exists (select 1 from public.lead_matches where lead_id = v_l.id and kitchen_id = p_kitchen) end) then
    raise exception 'kitchen_not_available' using errcode = '22023';
  end if;
  perform private.rate_limit('lead_confirm_message_day', v_l.id::text, 3, interval '1 day', 'too_many_requests');
  -- Already decided: answer exactly as below, but send nothing (the phone holder has their link).
  if private.lead_decided(v_l) then
    return jsonb_build_object('status', 'confirm_sent', 'kitchen_name', v_k.name, 'phone_last4', v_l.phone_last4);
  end if;

  insert into public.lead_confirmations (lead_id, kitchen_id, token_hash, expires_at, created_at)
  values (v_l.id, p_kitchen, encode(extensions.digest(v_confirm, 'sha256'), 'hex'), private.now() + interval '24 hours', private.now())
  on conflict (lead_id) do update
    set kitchen_id = excluded.kitchen_id, token_hash = excluded.token_hash, expires_at = excluded.expires_at,
        created_at = excluded.created_at, used_at = null;
  insert into public.notifications_outbox (channel, recipient_type, recipient_id, template, payload, dedupe_key)
  values ('whatsapp', 'lead', v_l.id, 'lead_confirm',
          jsonb_build_object('name', split_part(coalesce(nullif(trim(v_l.name), ''), 'there'), ' ', 1), 'kitchen_name', v_k.name,
                             'trial_meals', v_k.trial_meals, 'url', private.public_web_url() || '/find/confirm/' || v_confirm),
          'lead_confirm:' || v_l.id || ':' || left(encode(extensions.digest(v_confirm, 'sha256'), 'hex'), 16))
  on conflict (dedupe_key) do nothing;
  perform private.lead_event(v_l.id, 'confirm_sent', jsonb_build_object('kitchen_id', p_kitchen));
  return jsonb_build_object('status', 'confirm_sent', 'kitchen_name', v_k.name, 'phone_last4', v_l.phone_last4);
end;
$$;

-- 3. The confirm link.
create or replace function public.lead_confirm(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_c public.lead_confirmations;
  v_l public.leads;
  v_k public.kitchens;
  v_s public.subscriptions;
  v_p public.plans;
  v_result jsonb;
begin
  perform private.require_feature('marketplace');
  select * into v_c from public.lead_confirmations
  where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex') and expires_at > private.now()
  for update;
  if v_c.lead_id is null then
    raise exception 'invalid_link' using errcode = '22023';
  end if;
  select * into v_l from public.leads where id = v_c.lead_id for update;
  select * into v_k from public.kitchens where id = v_c.kitchen_id;
  -- Opened again (or the lead was converted another way): the booking, but no new customer-page
  -- link. The page link went out with the first opening; minting one here would let a forwarded
  -- message undo the owner revoking the customer's links.
  if v_c.used_at is not null or v_l.customer_id is not null then
    if v_l.chosen_kitchen_id is distinct from v_c.kitchen_id then
      raise exception 'already_converted' using errcode = '22023';
    end if;
    select * into v_s from public.subscriptions where customer_id = v_l.customer_id order by created_at limit 1;
    select * into v_p from public.plans where id = v_s.plan_id;
    return jsonb_build_object('already_confirmed', true, 'customer_id', v_l.customer_id, 'kitchen_name', v_k.name,
      'plan_name', v_p.name, 'trial_meals', v_k.trial_meals, 'price_per_meal_paise', v_p.price_per_meal_paise,
      'trial_amount_paise', v_k.trial_meals * v_p.price_per_meal_paise, 'portal_token', null, 'portal_url', null);
  end if;
  -- D-190: checked again when the link is opened (the kitchen's settings, or the lead's latest visit,
  -- may have changed): a kitchen that is not on the marketplace never gets a platform customer here.
  if not coalesce(private.kitchen_takes_lead(v_k, v_l), false) then
    raise exception 'kitchen_not_available' using errcode = '22023';
  end if;
  v_result := private.convert_lead(v_c.lead_id, v_c.kitchen_id, null, 'web');
  update public.lead_confirmations set used_at = private.now() where lead_id = v_c.lead_id;
  return v_result || jsonb_build_object('already_confirmed', false);
end;
$$;

-- 4. The kitchen page.
create or replace function public.kitchen_profile(p_slug text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  perform private.require_feature('marketplace');
  return (
  select jsonb_build_object(
    'id', k.id, 'name', k.name, 'slug', k.slug, 'area', k.area, 'city', k.city, 'description', k.description,
    'cuisine_tags', k.cuisine_tags, 'photo_paths', k.photo_paths, 'fssai_no', k.fssai_no,
    'service_radius_km', k.service_radius_km, 'weekly_off', k.weekly_off, 'trial_meals', k.trial_meals,
    'accepting', k.accepts_platform_leads and sp.space,
    -- D-190: what each kind of visit can book: 'open', 'full' (no space tomorrow) or 'off'. A plain visit
    -- books platform customers; a visit through the kitchen's own link also books an own-link kitchen.
    'booking', jsonb_build_object(
      'platform', case when not k.accepts_platform_leads then 'off' when sp.space then 'open' else 'full' end,
      'own_link', case when not (k.accepts_platform_leads or k.accepts_own_link_leads) then 'off'
                       when sp.space then 'open' else 'full' end),
    'rating', (select jsonb_build_object('avg', avg_rating, 'reviews', reviews) from private.kitchen_rating(k.id)),
    'plans', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'slots', p.slots, 'diet', p.diet,
                                                           'days_of_week', p.days_of_week, 'price_per_meal_paise', p.price_per_meal_paise,
                                                           'description', p.description) order by p.price_per_meal_paise)
                       from public.plans p where p.kitchen_id = k.id and p.active), '[]'::jsonb),
    'menu', coalesce((select jsonb_agg(jsonb_build_object('date', m.service_date, 'slot', m.slot, 'dishes', m.dishes)
                                       order by m.service_date, m.slot)
                      from public.menus m where m.kitchen_id = k.id and m.published
                        and m.service_date between private.ist_today() and private.ist_today() + 6), '[]'::jsonb),
    'reviews', coalesce((select jsonb_agg(jsonb_build_object('rating', r.rating, 'comment', r.comment,
                                                             'name', split_part(c.name, ' ', 1), 'date', r.created_at::date)
                                          order by r.created_at desc)
                         from (select * from public.kitchen_reviews r0 where r0.kitchen_id = k.id and r0.verified and not r0.hidden
                               order by r0.created_at desc limit 10) r
                         join public.customers c on c.id = r.customer_id), '[]'::jsonb)
  )
  from public.kitchens k
  cross join lateral (select private.spare_capacity(k.id, 'lunch', private.ist_today() + 1) > 0
                             or private.spare_capacity(k.id, 'dinner', private.ist_today() + 1) > 0 as space) sp
  where k.slug = lower(p_slug) and k.status = 'active');
end;
$$;

-- 5. The WhatsApp pick.
create or replace function public.wa_lead_choose(p_lead uuid, p_kitchen uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_l public.leads;
  v_k public.kitchens;
begin
  select * into v_l from public.leads where id = p_lead;
  select * into v_k from public.kitchens where id = p_kitchen;
  -- D-190: the kitchen must still take this lead when it is picked, as in lead_choose (its settings may
  -- have changed since the lead was matched).
  if not exists (select 1 from public.lead_matches where lead_id = p_lead and kitchen_id = p_kitchen)
     or v_k.id is null or v_k.status <> 'active' or not private.kitchen_takes_lead(v_k, v_l) then
    raise exception 'kitchen_not_available' using errcode = '22023';
  end if;
  return private.convert_lead(p_lead, p_kitchen, null, 'whatsapp');
end;
$$;
