-- D-190, decided by the owner on 2026-12-24: a kitchen's own link brings the kitchen's own customer.
--
-- The owner's Share screen and kitchen poster (G2, D-193) point to /k/<slug>?via=own. That page's
-- "Start a trial" sends the website form the campaign own-<slug> (ownCampaign in @tiffin/core: cut to
-- 60 characters). Until now the lead still became platform-sourced, so once a commission rate is set
-- kitchens would pay for customers they brought themselves.
--
--   1. leads.own_kitchen_id: the kitchen whose own link the lead's latest website visit came through.
--      Every website enquiry (submit_lead) sets it: that kitchen (source 'website' with its own-
--      campaign), or null for a visit through the platform's own pages, ads and posters. Other
--      channels (WhatsApp bot, lead intake, the platform team, kitchen switching) leave it alone.
--   2. private.match_kitchens: that kitchen comes first whenever it can take the lead, so it is always
--      in the top 3. The website then shows only it (when it cannot take the order, the usual nearby
--      kitchens, and a kitchen picked there is the platform's customer).
--   3. private.convert_lead, the only place a lead becomes a customer: picking the own-link kitchen
--      makes the kitchen's own customer (source 'web', never platform_sourced: no commission in
--      private.payment_link_record, no kitchen switching), and owners and managers get
--      own_link_customer instead of new_platform_customer. Prepaid either way (the trial is paid
--      first), as platform customers always were.
--   4. private.member_alert_text: the push / in-app text of own_link_customer.
-- Bodies are the latest ones (submit_lead: 20261112000400; match_kitchens and convert_lead:
-- 20261101000100; member_alert_text: 20261130000500), changed only where marked D-190.

alter table public.leads add column own_kitchen_id uuid references public.kitchens (id) on delete set null;
comment on column public.leads.own_kitchen_id is
  'D-190: the kitchen whose own link (own-<slug>) the latest website enquiry came through; converting into it makes the kitchen''s own customer.';

-- The kitchen a campaign is the own link of ('own-' || slug, cut to 60 characters like ownCampaign),
-- or null. Two slugs that cut to the same code name no kitchen.
create or replace function private.own_link_kitchen(p_campaign text)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select (array_agg(k.id))[1]
  from public.kitchens k
  where lower(trim(p_campaign)) like 'own-%' and left('own-' || k.slug, 60) = lower(trim(p_campaign))
  having count(*) = 1;
$$;

-- 1. Website "find a tiffin" form: safety's body + the own-link kitchen of this visit.
create or replace function public.submit_lead(
  p_name text, p_phone text, p_area text default null, p_slots public.meal_slot[] default '{lunch}',
  p_diet public.diet_type default 'veg', p_budget_paise integer default null, p_start date default null,
  p_lat double precision default null, p_lng double precision default null, p_address text default null,
  p_source public.lead_source default 'website', p_campaign text default null, p_consent boolean default false,
  p_whatsapp_opt_in boolean default false, p_language public.language_code default 'en'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
  v_token text := translate(encode(extensions.gen_random_bytes(24), 'base64'), '+/=', '-_');
  v_phone text := private.normalize_phone(p_phone);
  v_ip text := private.request_client_ip();
  v_area public.areas;
  v_lat double precision := p_lat;
  v_lng double precision := p_lng;
  v_l public.leads;
  v_status text;
  v_kitchens jsonb;
begin
  perform private.require_feature('marketplace');
  perform private.rate_limit('submit_lead_ip_hour', v_ip, 10, interval '1 hour');
  perform private.rate_limit('submit_lead_ip_day', v_ip, 30, interval '1 day');
  perform private.rate_limit('submit_lead_all_hour', 'all', 500, interval '1 hour');
  if not coalesce(p_consent, false) then
    raise exception 'consent_required' using errcode = '22023';
  end if;
  if v_phone is null then
    raise exception 'invalid_phone' using errcode = '22023';
  end if;
  if nullif(trim(p_name), '') is null then
    raise exception 'name_required' using errcode = '22023';
  end if;
  if p_source not in ('website', 'instagram', 'google_ads', 'referral', 'other') then
    raise exception 'invalid_source' using errcode = '22023';
  end if;
  -- The visitor's own location: a shared pin, else a known area's centre.
  if v_lat is null or v_lng is null then
    v_area := private.find_area(p_area);
    v_lat := v_area.lat;
    v_lng := v_area.lng;
  end if;
  if v_lat is null or v_lng is null then
    raise exception 'location_required' using errcode = '22023';
  end if;
  -- Abuse guard: at most 5 website submissions per phone per day.
  if (select count(*) from public.lead_events e join public.leads l on l.id = e.lead_id
      where l.phone_hash = private.phone_hash(v_phone) and e.event in ('created', 'enquiry')
        and e.created_at > private.now() - interval '1 day') >= 5 then
    raise exception 'too_many_requests' using errcode = '22023';
  end if;
  v_id := private.upsert_lead(v_phone, p_source, p_campaign, null,
    jsonb_strip_nulls(jsonb_build_object('name', p_name, 'area', coalesce(v_area.name, p_area), 'address_text', p_address,
      'lat', v_lat, 'lng', v_lng, 'slots', to_jsonb(p_slots), 'diet', p_diet, 'budget_per_meal_paise', p_budget_paise,
      'start_date', p_start, 'language', p_language)),
    true, p_whatsapp_opt_in);
  -- This enquiry replaces the earlier one's preferences (upsert_lead merges them): the shortlist and
  -- the answer must never reflect what someone else stored on this number.
  update public.leads set token_hash = encode(extensions.digest(v_token, 'sha256'), 'hex'),
                          token_expires_at = private.now() + interval '24 hours',
                          area = coalesce(v_area.name, nullif(trim(p_area), '')),
                          area_id = v_area.id,
                          budget_per_meal_paise = p_budget_paise,
                          start_date = p_start,
                          -- D-190: the kitchen whose own link (or poster) this visit came through, else
                          -- null: a later visit through the platform's pages, ads or posters clears it.
                          -- Only plain website visits count (the kitchen page sends no source), so a
                          -- platform poster or ad given an own- code by mistake never makes one.
                          own_kitchen_id = case when p_source = 'website' then private.own_link_kitchen(p_campaign) end
  where id = v_id
  returning * into v_l;
  if private.lead_decided(v_l) then
    v_kitchens := private.lead_fresh_shortlist(v_id);
    v_status := case when jsonb_array_length(v_kitchens) > 0 then 'matched' else 'waitlist' end;
  else
    v_kitchens := private.refresh_lead_matches(v_id);
    v_status := (select status::text from public.leads where id = v_id);
  end if;
  return jsonb_build_object('token', v_token, 'status', v_status, 'area', coalesce(v_area.name, nullif(trim(p_area), '')),
                            'kitchens', v_kitchens);
end;
$$;

-- 2. Matching: M7's body + the own-link kitchen first.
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
    where k.status = 'active' and k.accepts_platform_leads and k.geo_point is not null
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

-- 3. Lead → customer: M7's body + the kitchen's own customer when it came through its own link.
create or replace function private.convert_lead(p_lead uuid, p_kitchen uuid, p_plan uuid, p_channel text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_l public.leads;
  v_k public.kitchens;
  v_p public.plans;
  v_phone text;
  v_customer uuid;
  v_address uuid;
  v_token text;
  v_own boolean;
begin
  select * into v_l from public.leads where id = p_lead for update;
  if v_l.id is null then
    raise exception 'not_found' using errcode = 'P0002';
  end if;
  if v_l.customer_id is not null then
    raise exception 'already_converted' using errcode = '22023';
  end if;
  select * into v_k from public.kitchens where id = p_kitchen;
  if v_k.id is null or v_k.status <> 'active' then
    raise exception 'kitchen_not_available' using errcode = '22023';
  end if;
  select * into v_p from public.plans where id = coalesce(p_plan, (select plan_id from public.lead_matches where lead_id = p_lead and kitchen_id = p_kitchen))
    and kitchen_id = p_kitchen and active;
  if v_p.id is null then
    raise exception 'no_plan' using errcode = '22023';
  end if;
  if v_l.phone_enc is null then
    raise exception 'invalid_phone' using errcode = '22023';
  end if;
  v_phone := private.decrypt_phone(v_l.phone_enc);
  -- Already this kitchen's customer: the platform did not bring them.
  if exists (select 1 from public.customers where kitchen_id = p_kitchen and phone_hash = v_l.phone_hash and deleted_at is null) then
    raise exception 'already_customer' using errcode = '23505';
  end if;
  -- D-190: the lead's latest website visit came through this kitchen's own link, so the kitchen
  -- brought them: its own customer, never platform-sourced (no commission, no switching kitchens
  -- through the platform). Picked from the shortlist of any other kitchen: the platform's customer.
  v_own := coalesce(v_l.own_kitchen_id = p_kitchen, false);

  -- The trial is paid first, so the customer is prepaid whoever brought them (D-115: what platform
  -- customers always got); the owner can switch them to monthly with set_billing_mode.
  insert into public.customers (kitchen_id, name, phone_enc, phone_hash, phone_last4, source, platform_sourced,
    whatsapp_opt_in, preferred_language, diet, notes, consent_at, consent_basis, billing_mode)
  values (p_kitchen, coalesce(nullif(trim(v_l.name), ''), 'Customer ' || v_l.phone_last4), v_l.phone_enc, v_l.phone_hash,
    v_l.phone_last4, case when v_own then 'web' else 'platform' end::public.customer_source, not v_own,
    v_l.whatsapp_opt_in, v_l.language, coalesce(v_l.diet, v_p.diet),
    case when v_own then 'Joined through your own link (your kitchen page)'
         else 'Via Tiffin platform' || coalesce(' (' || v_l.source || coalesce('/' || v_l.campaign, '') || ')', '') end,
    coalesce(v_l.consent_at, private.now()), 'customer', 'prepaid')
  returning id into v_customer;
  insert into public.consents (kitchen_id, customer_id, purpose, basis, channel)
  values (p_kitchen, v_customer, 'service_contact', 'customer', p_channel);
  if v_l.whatsapp_opt_in then
    insert into public.consents (kitchen_id, customer_id, purpose, basis, channel)
    values (p_kitchen, v_customer, 'whatsapp', 'customer', p_channel);
  end if;
  insert into public.addresses (kitchen_id, customer_id, line1, area, lat, lng, label)
  values (p_kitchen, v_customer, v_l.address_text, v_l.area, v_l.lat, v_l.lng, 'Home')
  returning id into v_address;
  insert into public.subscriptions (kitchen_id, customer_id, plan_id, address_id, start_date, status)
  values (p_kitchen, v_customer, v_p.id, v_address,
          greatest(coalesce(v_l.start_date, private.ist_today() + 1), private.ist_today() + 1), 'trial');

  update public.leads set chosen_kitchen_id = p_kitchen, customer_id = v_customer, status = 'matched',
                          matched_at = coalesce(matched_at, private.now())
  where id = p_lead;
  perform private.lead_event(p_lead, 'chose_kitchen', jsonb_build_object('kitchen_id', p_kitchen, 'plan_id', v_p.id, 'channel', p_channel,
                                                               'own_link', v_own));

  if v_own then
    -- Tell the owners and managers: a new customer through their own link.
    perform private.notify_owners(p_kitchen, 'own_link_customer',
      jsonb_build_object('customer_id', v_customer, 'customer_name', coalesce(v_l.name, 'A customer'), 'area', v_l.area,
                         'plan_name', v_p.name, 'trial_meals', v_k.trial_meals),
      'own_link_customer:' || v_customer);
  else
    -- Tell the owners: a new customer from the platform (managers get a copy by trigger).
    insert into public.notifications_outbox (kitchen_id, channel, recipient_type, recipient_id, template, payload, dedupe_key)
    select p_kitchen, 'whatsapp', 'member', m.user_id, 'new_platform_customer',
           jsonb_build_object('customer_name', coalesce(v_l.name, 'A customer'), 'area', v_l.area, 'plan_name', v_p.name,
                              'trial_meals', v_k.trial_meals),
           'new_platform_customer:' || v_customer || ':' || m.user_id
    from public.members m where m.kitchen_id = p_kitchen and m.role = 'owner'
    on conflict (dedupe_key) do nothing;
  end if;

  v_token := private.issue_magic_link(v_customer, 14);
  return jsonb_build_object('customer_id', v_customer, 'kitchen_name', v_k.name, 'plan_name', v_p.name,
    'trial_meals', v_k.trial_meals, 'price_per_meal_paise', v_p.price_per_meal_paise,
    'trial_amount_paise', v_k.trial_meals * v_p.price_per_meal_paise, 'portal_token', v_token,
    'portal_url', private.public_web_url() || '/c/' || v_token);
end;
$$;

-- 4. Member alert texts: the merge's body (20261130000500) + own_link_customer.
create or replace function private.member_alert_text(p_template text, p_payload jsonb, p_kitchen_name text)
returns jsonb
language plpgsql
stable
set search_path = ''
as $$
declare
  p jsonb := coalesce(p_payload, '{}'::jsonb);
  k text := coalesce(nullif(p_kitchen_name, ''), 'Your kitchen');
  v_slot text := initcap(coalesce(p ->> 'slot', ''));
begin
  return case p_template
    when 'production_sheet' then jsonb_build_object(
      'title', format('Final count: %s %s', v_slot, private.fmt_day(p ->> 'service_date')),
      'body', format('%s meals (veg %s, non-veg %s, Jain %s). Packing list is in the app.',
        coalesce(p #>> '{totals,total_meals}', '0'), coalesce(p #>> '{totals,by_diet,veg}', '0'),
        coalesce(p #>> '{totals,by_diet,nonveg}', '0'), coalesce(p #>> '{totals,by_diet,jain}', '0')),
      'path', '/')
    when 'owner_daily_summary' then jsonb_build_object(
      'title', format('%s: lunch %s, dinner %s', private.fmt_day(p ->> 'service_date'),
        coalesce(p #>> '{lunch,total_meals}', '0'), coalesce(p #>> '{dinner,total_meals}', '0')),
      'body', format('Counts are a preview until the cutoff. Collected today: %s. Low stock: %s.',
        case when p ? 'collections_paise' then private.fmt_rupees((p ->> 'collections_paise')::numeric) else 'see app' end,
        coalesce(nullif((select string_agg(x, ', ') from jsonb_array_elements_text(coalesce(p -> 'low_stock', '[]'::jsonb)) x), ''), 'none')),
      'path', '/')
    when 'stock_alert' then jsonb_build_object(
      'title', 'Stock alert',
      'body', case p ->> 'kind'
        when 'price_jump' then format('%s price up %s%% (%s to %s per %s)', p ->> 'item', p ->> 'pct',
          private.fmt_rupees((p ->> 'from_paise')::numeric), private.fmt_rupees((p ->> 'to_paise')::numeric), p ->> 'unit')
        when 'variance' then format('Stock-take found %s %s by %s%s', p ->> 'item',
          case when (p ->> 'variance')::numeric < 0 then 'short' else 'over' end,
          private.fmt_qty(abs((p ->> 'variance')::numeric)::text, p ->> 'unit'),
          case when p ->> 'reason' is not null then format(' (%s)', p ->> 'reason') else '' end)
        else format('%s is low: %s left (minimum %s)', p ->> 'item', private.fmt_qty(p ->> 'stock', p ->> 'unit'),
          private.fmt_qty(p ->> 'min_qty', p ->> 'unit')) end,
      'path', '/stock')
    when 'weather_alert' then jsonb_build_object(
      'title', case p ->> 'kind' when 'heat' then 'Severe heat expected' when 'rain_heat' then 'Heavy rain and heat expected'
                                 else 'Heavy rain expected' end,
      'body', format('During %s delivery on %s. Plan riders and packing.', lower(coalesce(nullif(v_slot, ''), 'lunch')),
        private.fmt_day(p ->> 'service_date')),
      'path', '/notifications')
    when 'late_delivery_alert' then jsonb_build_object(
      'title', 'Deliveries running late',
      'body', format('%s stop(s) on %s (%s) not delivered %s minutes after packing.', coalesce(p ->> 'pending_stops', '?'),
        coalesce(p ->> 'route_name', 'a route'), coalesce(p ->> 'rider_name', 'no rider'), coalesce(p ->> 'minutes', '90')),
      'path', '/notifications')
    when 'customer_switched_out' then jsonb_build_object(
      'title', 'A customer is moving',
      'body', format('%s moves to another kitchen from %s. Unused meals are refunded automatically.',
        coalesce(p ->> 'customer_name', 'A customer'), private.fmt_day(p ->> 'effective_date')),
      'path', '/notifications')
    -- Wave 3 safety: Razorpay Route could not pay the kitchen its share (template transfer_failed).
    when 'transfer_failed' then jsonb_build_object(
      'title', 'Bank transfer failed',
      'body', format('%s from an online payment did not reach your bank (%s). Our team is looking into it.',
        case when p ? 'amount_paise' then private.fmt_rupees((p ->> 'amount_paise')::numeric) else 'A payment' end,
        left(coalesce(p ->> 'error', 'transfer failed'), 120)),
      'path', '/notifications')
    when 'inbox_alert' then jsonb_build_object(
      'title', 'Needs a reply',
      'body', format('%s (%s)', coalesce(p ->> 'customer_name', 'A customer'),
        case when p ? 'complaint_id' then 'complaint: ' || coalesce(p ->> 'category', 'other') else coalesce(p ->> 'reason', 'message') end),
      'path', '/inbox')
    when 'new_platform_customer' then jsonb_build_object(
      'title', 'New customer from Tiffin',
      'body', format('%s (%s), %s, trial of %s meals.', coalesce(p ->> 'customer_name', 'A customer'), coalesce(p ->> 'area', '-'),
        coalesce(p ->> 'plan_name', ''), coalesce(p ->> 'trial_meals', '')),
      'path', '/customers')
    when 'own_link_customer' then jsonb_build_object(
      'title', 'New customer from your link',
      'body', format('%s (%s), %s, trial of %s meals. Your own customer: no platform commission.',
        coalesce(p ->> 'customer_name', 'A customer'), coalesce(p ->> 'area', '-'), coalesce(p ->> 'plan_name', ''),
        coalesce(p ->> 'trial_meals', '')),
      'path', '/customers')
    when 'stop_credit_request' then jsonb_build_object(
      'title', 'Credit to approve',
      'body', format('%s marked %s''s %s %s failed (%s). Give %s meal(s) back?', coalesce(p ->> 'rider_name', 'A rider'),
        coalesce(p ->> 'customer_name', 'a customer'), lower(coalesce(nullif(v_slot, ''), 'meal')),
        private.fmt_day(p ->> 'service_date'), replace(coalesce(p ->> 'reason', ''), '_', ' '), coalesce(p ->> 'meals', '1')),
      'path', '/handover')
    else jsonb_build_object('title', k, 'body', initcap(replace(coalesce(p_template, 'update'), '_', ' ')), 'path', '/notifications')
  end || jsonb_build_object('kitchen_name', k);
exception when others then
  -- A malformed payload must never stop a push or the list: fall back to the plain title.
  return jsonb_build_object('title', k, 'body', initcap(replace(coalesce(p_template, 'update'), '_', ' ')),
                            'path', '/notifications', 'kitchen_name', k);
end;
$$;
