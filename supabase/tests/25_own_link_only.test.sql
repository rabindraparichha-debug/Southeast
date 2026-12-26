-- D-190 follow-up: a kitchen that is not on the marketplace takes trial bookings through its own link
-- and poster only (kitchens.accepts_own_link_leads). An owner-only, audited setting. Matching, the
-- website pick and confirm link, and the WhatsApp pick all apply private.kitchen_takes_lead, and the
-- kitchen page says what each kind of visit can book. Those customers are the kitchen's own.
begin;
create extension if not exists pgtap with schema extensions;
select plan(28);

-- Phase 2 flags (off by default, D-180), switched on inside this transaction.
update public.platform_settings set enabled = true where key in ('marketplace', 'customer_whatsapp');
select set_config('app.now', '2026-12-24 10:00:00+05:30', true);

create temp table t (k text primary key, v jsonb);
grant select, insert, update on t to anon, authenticated, service_role;

-- ===========================================================================
-- 1. The switch: off by default, owner-only, audited (seed kitchen A and its members)
-- ===========================================================================
select has_column('public', 'kitchens', 'accepts_own_link_leads', 'kitchens has the own-link switch');
select col_default_is('public', 'kitchens', 'accepts_own_link_leads', 'false', 'off until the owner turns it on');
select ok(has_column_privilege('authenticated', 'public.kitchens', 'accepts_own_link_leads', 'UPDATE'),
  'members can try to update it (RLS decides who)');
select ok(not has_column_privilege('anon', 'public.kitchens', 'accepts_own_link_leads', 'UPDATE'), 'anon cannot');

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000001","role":"authenticated"}', true);
update public.kitchens set accepts_own_link_leads = true where id = '10000000-0000-4000-a000-00000000000a';
select is((select accepts_own_link_leads from public.kitchens where id = '10000000-0000-4000-a000-00000000000a'), true,
  'the owner turns it on');
-- Everyone else in kitchen A, and kitchen B's owner: the update matches no row (exact-owner policy).
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000110","role":"authenticated"}', true);
update public.kitchens set accepts_own_link_leads = false where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000111","role":"authenticated"}', true);
update public.kitchens set accepts_own_link_leads = false where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000002","role":"authenticated"}', true);
update public.kitchens set accepts_own_link_leads = false where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000003","role":"authenticated"}', true);
update public.kitchens set accepts_own_link_leads = false where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000011","role":"authenticated"}', true);
update public.kitchens set accepts_own_link_leads = false where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000001","role":"authenticated"}', true);
select is((select accepts_own_link_leads from public.kitchens where id = '10000000-0000-4000-a000-00000000000a'), true,
  'manager, accountant, staff, rider and another kitchen''s owner cannot change it');
reset role;
set local role anon;
select throws_ok($$ update public.kitchens set accepts_own_link_leads = false where id = '10000000-0000-4000-a000-00000000000a' $$,
  '42501', null, 'anon cannot update kitchens');
reset role;
select is((select array_agg(actor_id::text) from public.audit_log
           where table_name = 'kitchens' and row_id = '10000000-0000-4000-a000-00000000000a' and action = 'UPDATE'
             and (after ->> 'accepts_own_link_leads') is distinct from (before ->> 'accepts_own_link_leads')),
  array['00000000-0000-4000-a000-000000000001'], 'the change is in the audit log, by the owner (refused ones are not)');

-- ===========================================================================
-- 2. Four live kitchens around Patia (20.3553, 85.8197), and what their page offers
-- ===========================================================================
-- Keep every other kitchen (seed, or left by integration runs) out of the way.
update public.kitchens set accepts_platform_leads = false, accepts_own_link_leads = false;
insert into auth.users (instance_id, id, aud, role, phone, phone_confirmed_at, created_at, updated_at) values
  ('00000000-0000-0000-0000-000000000000', 'f4000000-0000-4000-f000-000000000001', 'authenticated', 'authenticated', '919777500901', now(), now(), now());
insert into public.kitchens (id, name, slug, owner_id, lat, lng, service_radius_km, fssai_no, capacity_lunch, capacity_dinner, status,
                             accepts_platform_leads, accepts_own_link_leads) values
  ('87000000-0000-4000-f000-000000000001', 'Home Only Kitchen', 'home-only-d190', 'f4000000-0000-4000-f000-000000000001',
   20.3600, 85.8197, 3, '12026001019101', 40, 40, 'active', false, true),
  ('87000000-0000-4000-f000-000000000002', 'Market Kitchen', 'market-kitchen-d190', 'f4000000-0000-4000-f000-000000000001',
   20.3560, 85.8197, 3, '12026001019102', 40, 40, 'active', true, false),
  ('87000000-0000-4000-f000-000000000003', 'Closed Kitchen', 'closed-kitchen-d190', 'f4000000-0000-4000-f000-000000000001',
   20.3570, 85.8197, 3, '12026001019103', 40, 40, 'active', false, false),
  ('87000000-0000-4000-f000-000000000004', 'Full Kitchen', 'full-kitchen-d190', 'f4000000-0000-4000-f000-000000000001',
   20.3580, 85.8197, 3, '12026001019104', 0, 0, 'active', true, false);
insert into public.members (kitchen_id, user_id, role)
select k, 'f4000000-0000-4000-f000-000000000001', 'owner'
from unnest('{87000000-0000-4000-f000-000000000001,87000000-0000-4000-f000-000000000002,87000000-0000-4000-f000-000000000003,87000000-0000-4000-f000-000000000004}'::uuid[]) k;
insert into public.kitchen_settings (kitchen_id)
select unnest('{87000000-0000-4000-f000-000000000001,87000000-0000-4000-f000-000000000002,87000000-0000-4000-f000-000000000003,87000000-0000-4000-f000-000000000004}'::uuid[]);
insert into public.plans (kitchen_id, name, slots, diet, price_per_meal_paise) values
  ('87000000-0000-4000-f000-000000000001', 'Home Veg Lunch', '{lunch}', 'veg', 8000),
  ('87000000-0000-4000-f000-000000000002', 'Market Veg Lunch', '{lunch}', 'veg', 7000),
  ('87000000-0000-4000-f000-000000000003', 'Closed Veg Lunch', '{lunch}', 'veg', 7500),
  ('87000000-0000-4000-f000-000000000004', 'Full Veg Lunch', '{lunch}', 'veg', 7000);

select set_config('request.jwt.claims', '{"role":"anon"}', true);
set local role anon;
select is(public.kitchen_profile('home-only-d190') -> 'booking', '{"platform": "off", "own_link": "open"}'::jsonb,
  'not on the marketplace: a plain visit cannot book, a visit through its own link can');
select is(public.kitchen_profile('home-only-d190') -> 'accepting', 'false'::jsonb,
  '...and it is not "accepting" for plain visits and search engines');
select is(public.kitchen_profile('market-kitchen-d190') -> 'booking', '{"platform": "open", "own_link": "open"}'::jsonb,
  'a kitchen taking platform customers takes own-link bookings too');
select is(public.kitchen_profile('closed-kitchen-d190') -> 'booking', '{"platform": "off", "own_link": "off"}'::jsonb,
  'with both switches off, no visit can book');
select is(public.kitchen_profile('full-kitchen-d190') -> 'booking', '{"platform": "full", "own_link": "full"}'::jsonb,
  'with no space tomorrow, the kitchen is full whatever the visit');
reset role;

-- ===========================================================================
-- 3. Matching and the website pick
-- ===========================================================================
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.110"}', true);
insert into t select 'plain', public.submit_lead('Chitra Plain', '9777500001', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_consent => true);
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.111"}', true);
insert into t select 'own', public.submit_lead('Deepa Own', '9777500002', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-home-only-d190', p_consent => true, p_whatsapp_opt_in => true);
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.112"}', true);
insert into t select 'closed_own', public.submit_lead('Hema Closed', '9777500006', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-closed-kitchen-d190', p_consent => true);
reset role;
select ok(not ((select v -> 'kitchens' from t where k = 'plain') @> '[{"kitchen_id": "87000000-0000-4000-f000-000000000001"}]')
          and (select v -> 'kitchens' from t where k = 'plain') @> '[{"kitchen_id": "87000000-0000-4000-f000-000000000002"}]',
  'a plain visit is offered the marketplace''s kitchens, never a kitchen that is not on the marketplace');
select ok((select v -> 'kitchens' from t where k = 'own') @> '[{"kitchen_id": "87000000-0000-4000-f000-000000000001"}]',
  'a visit through its own link is offered it');
select ok(not ((select v -> 'kitchens' from t where k = 'closed_own') @> '[{"kitchen_id": "87000000-0000-4000-f000-000000000003"}]')
          and (select v -> 'kitchens' from t where k = 'closed_own') @> '[{"kitchen_id": "87000000-0000-4000-f000-000000000002"}]',
  'with both switches off, not even its own link books it: the visitor sees the kitchens nearby');

-- The owner switches own-link bookings off after Deepa's visit: her pick is refused.
update public.kitchens set accepts_own_link_leads = false where id = '87000000-0000-4000-f000-000000000001';
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.113"}', true);
select throws_ok(format('select public.lead_choose(%L, %L)', (select v ->> 'token' from t where k = 'own'), '87000000-0000-4000-f000-000000000001'),
  '22023', 'kitchen_not_available', 'switched off after the visit: the pick is refused');
reset role;
update public.kitchens set accepts_own_link_leads = true where id = '87000000-0000-4000-f000-000000000001';
set local role service_role;
insert into t select 'own_pick', public.lead_choose((select v ->> 'token' from t where k = 'own'), '87000000-0000-4000-f000-000000000001');
reset role;
select is((select v ->> 'status' from t where k = 'own_pick'), 'confirm_sent', 'switched on again: the confirmation link is sent');
insert into t select 'own_confirm', jsonb_build_object('token', substring(o.payload ->> 'url' from '/find/confirm/(.+)$'))
from public.notifications_outbox o join public.leads l on l.id = o.recipient_id
where o.template = 'lead_confirm' and l.phone_hash = private.phone_hash('+919777500002');
select set_config('request.jwt.claims', '{"role":"anon"}', true);
set local role anon;
insert into t select 'own_customer', public.lead_confirm((select v ->> 'token' from t where k = 'own_confirm'));
reset role;
select is((select c.kitchen_id || '/' || c.source || '/' || c.platform_sourced || '/' || c.billing_mode from public.customers c
           where c.id = (select (v ->> 'customer_id')::uuid from t where k = 'own_customer')),
  '87000000-0000-4000-f000-000000000001/web/false/prepaid', 'Deepa is the kitchen''s own customer (prepaid, like every website trial)');
select is((select count(*) from public.notifications_outbox where template = 'own_link_customer' and recipient_type = 'member'
           and payload ->> 'customer_id' = (select v ->> 'customer_id' from t where k = 'own_customer')), 1::bigint,
  'and the owner is told: a new customer through their own link');

-- ===========================================================================
-- 4. The confirm link is checked again when it is opened
-- ===========================================================================
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.114"}', true);
insert into t select 'late', public.submit_lead('Esha Late', '9777500003', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-home-only-d190', p_consent => true);
insert into t select 'late_pick', public.lead_choose((select v ->> 'token' from t where k = 'late'), '87000000-0000-4000-f000-000000000001');
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.115"}', true);
insert into t select 'back', public.submit_lead('Farah Back', '9777500004', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-home-only-d190', p_consent => true);
insert into t select 'back_pick', public.lead_choose((select v ->> 'token' from t where k = 'back'), '87000000-0000-4000-f000-000000000001');
-- Farah comes back through the platform's own page before she opens her link.
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.116"}', true);
select lives_ok($$ select public.submit_lead('Farah Back', '9777500004', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_consent => true) $$, 'a visitor comes back through the platform''s own page');
reset role;
insert into t select 'late_confirm', jsonb_build_object('token', substring(o.payload ->> 'url' from '/find/confirm/(.+)$'))
from public.notifications_outbox o join public.leads l on l.id = o.recipient_id
where o.template = 'lead_confirm' and l.phone_hash = private.phone_hash('+919777500003');
insert into t select 'back_confirm', jsonb_build_object('token', substring(o.payload ->> 'url' from '/find/confirm/(.+)$'))
from public.notifications_outbox o join public.leads l on l.id = o.recipient_id
where o.template = 'lead_confirm' and l.phone_hash = private.phone_hash('+919777500004');

-- Esha: the owner switched own-link bookings off before she opened her link.
update public.kitchens set accepts_own_link_leads = false where id = '87000000-0000-4000-f000-000000000001';
set local role anon;
select throws_ok(format('select public.lead_confirm(%L)', (select v ->> 'token' from t where k = 'late_confirm')),
  '22023', 'kitchen_not_available', 'switched off before the link is opened: no booking');
reset role;
update public.kitchens set accepts_own_link_leads = true where id = '87000000-0000-4000-f000-000000000001';
set local role anon;
select throws_ok(format('select public.lead_confirm(%L)', (select v ->> 'token' from t where k = 'back_confirm')),
  '22023', 'kitchen_not_available',
  'after a later visit through the platform''s page the kitchen would get a platform customer, so it is refused');
reset role;
select is((select count(*) from public.customers c where c.kitchen_id = '87000000-0000-4000-f000-000000000001'), 1::bigint,
  'neither of them became a customer (only Deepa, through the own link)');

-- ===========================================================================
-- 5. The WhatsApp pick checks the same rule
-- ===========================================================================
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.117"}', true);
select lives_ok($$ select public.submit_lead('Gita Bot', '9777500005', p_lat => 20.3553, p_lng => 85.8197, p_budget_paise => 7000,
  p_campaign => 'own-home-only-d190', p_consent => true) $$, 'a visit through the own link, matched with the kitchen');
reset role;
update public.kitchens set accepts_own_link_leads = false where id = '87000000-0000-4000-f000-000000000001';
select throws_ok(format('select public.wa_lead_choose(%L, %L)',
    (select id from public.leads where phone_hash = private.phone_hash('+919777500005')), '87000000-0000-4000-f000-000000000001'),
  '22023', 'kitchen_not_available', 'switched off after matching: the WhatsApp pick is refused');
update public.kitchens set accepts_own_link_leads = true where id = '87000000-0000-4000-f000-000000000001';
insert into t select 'bot_customer', public.wa_lead_choose((select id from public.leads where phone_hash = private.phone_hash('+919777500005')),
  '87000000-0000-4000-f000-000000000001');
select is((select c.source || '/' || c.platform_sourced from public.customers c
           where c.id = (select (v ->> 'customer_id')::uuid from t where k = 'bot_customer')),
  'web/false', 'switched on: picked on WhatsApp, the kitchen''s own customer');
-- The same check covers the marketplace: Market Kitchen stops taking platform customers after Chitra was matched with it.
update public.kitchens set accepts_platform_leads = false where id = '87000000-0000-4000-f000-000000000002';
select throws_ok(format('select public.wa_lead_choose(%L, %L)',
    (select id from public.leads where phone_hash = private.phone_hash('+919777500001')), '87000000-0000-4000-f000-000000000002'),
  '22023', 'kitchen_not_available', 'a kitchen that stopped taking platform customers after matching is not booked on WhatsApp either');

select * from finish();
rollback;
