-- D-190 (decided 2026-12-24): a kitchen's own link brings the kitchen's own customer.
-- The website campaign own-<slug> (cut to 60 characters like ownCampaign) names the kitchen; matching
-- puts that kitchen first; converting into it makes the kitchen's own customer (source web, never
-- platform-sourced, no commission; owners and managers get own_link_customer). Picking another
-- kitchen, or a later visit through the platform's own channels, keeps the platform's customer, and
-- other channels leave the own-link kitchen alone.
begin;
create extension if not exists pgtap with schema extensions;
select plan(35);

-- Phase 2 flags (off by default, D-180), switched on inside this transaction.
update public.platform_settings set enabled = true where key in ('marketplace', 'customer_whatsapp', 'online_payments');
select set_config('app.now', '2026-12-24 10:00:00+05:30', true);
-- Keep every other kitchen (seed, or left by integration runs) out of the way.
update public.kitchens set accepts_platform_leads = false;

create temp table t (k text primary key, v jsonb);
grant select, insert, update on t to anon, authenticated, service_role;

-- Two live kitchens around Patia (20.3553, 85.8197) with one owner; the own kitchen also has a
-- manager. The rival is cheaper, so it ranks first for a ₹70 budget unless the lead came through the
-- own kitchen's link. Three draft kitchens with 60-character slugs test the cut code.
insert into auth.users (instance_id, id, aud, role, phone, phone_confirmed_at, created_at, updated_at) values
  ('00000000-0000-0000-0000-000000000000', 'f3000000-0000-4000-f000-000000000001', 'authenticated', 'authenticated', '919777400901', now(), now(), now()),
  ('00000000-0000-0000-0000-000000000000', 'f3000000-0000-4000-f000-000000000002', 'authenticated', 'authenticated', '919777400902', now(), now(), now());
insert into public.kitchens (id, name, slug, owner_id, lat, lng, service_radius_km, fssai_no, capacity_lunch, status, accepts_platform_leads) values
  ('86000000-0000-4000-f000-000000000001', 'Own Kitchen', 'own-kitchen-d190', 'f3000000-0000-4000-f000-000000000001', 20.3600, 85.8197, 3, '12026001019001', 40, 'active', true),
  ('86000000-0000-4000-f000-000000000002', 'Rival Kitchen', 'rival-kitchen-d190', 'f3000000-0000-4000-f000-000000000001', 20.3560, 85.8197, 3, '12026001019002', 40, 'active', true),
  ('86000000-0000-4000-f000-000000000003', 'Long Slug A', 'long-' || repeat('x', 55), 'f3000000-0000-4000-f000-000000000001', 20.3553, 85.8197, 3, null, 40, 'draft', false),
  ('86000000-0000-4000-f000-000000000004', 'Long Slug B', 'long-' || repeat('x', 54) || 'y', 'f3000000-0000-4000-f000-000000000001', 20.3553, 85.8197, 3, null, 40, 'draft', false),
  ('86000000-0000-4000-f000-000000000005', 'Long Slug C', 'long-' || repeat('z', 55), 'f3000000-0000-4000-f000-000000000001', 20.3553, 85.8197, 3, null, 40, 'draft', false);
insert into public.members (kitchen_id, user_id, role) values
  ('86000000-0000-4000-f000-000000000001', 'f3000000-0000-4000-f000-000000000001', 'owner'),
  ('86000000-0000-4000-f000-000000000002', 'f3000000-0000-4000-f000-000000000001', 'owner'),
  ('86000000-0000-4000-f000-000000000001', 'f3000000-0000-4000-f000-000000000002', 'manager');
insert into public.kitchen_settings (kitchen_id) values ('86000000-0000-4000-f000-000000000001'), ('86000000-0000-4000-f000-000000000002');
insert into public.plans (kitchen_id, name, slots, diet, price_per_meal_paise) values
  ('86000000-0000-4000-f000-000000000001', 'Own Veg Lunch', '{lunch}', 'veg', 9000),
  ('86000000-0000-4000-f000-000000000002', 'Rival Veg Lunch', '{lunch}', 'veg', 7000);
-- Both pay 10% on the platform's customers (online payments).
insert into public.kitchen_payout_accounts (kitchen_id, razorpay_linked_account_id, kyc_status, commission_bps) values
  ('86000000-0000-4000-f000-000000000001', 'acc_D190Own', 'verified', 1000),
  ('86000000-0000-4000-f000-000000000002', 'acc_D190Rival', 'verified', 1000);

-- ===========================================================================
-- 1. Which kitchen a campaign is the own link of
-- ===========================================================================
select is(private.own_link_kitchen('own-own-kitchen-d190'), '86000000-0000-4000-f000-000000000001'::uuid,
  'own-<slug> names that kitchen');
select is(private.own_link_kitchen(' OWN-own-kitchen-d190 '), '86000000-0000-4000-f000-000000000001'::uuid,
  'whatever the case and the spaces around it');
select is(private.own_link_kitchen('own-long-' || repeat('z', 51)), '86000000-0000-4000-f000-000000000005'::uuid,
  'a 60-character slug is read back from the code cut to 60 characters, as ownCampaign cuts it');
select is(private.own_link_kitchen('own-long-' || repeat('x', 51)), null::uuid,
  'two slugs that cut to the same code name no kitchen');
select is(private.own_link_kitchen('own-nobody-here'), null::uuid, 'an own- code of no kitchen names none');
select is(private.own_link_kitchen('ig-dec'), null::uuid, 'a platform campaign names no kitchen');

-- ===========================================================================
-- 2. Each website visit sets the own-link kitchen, and matching puts it first
-- ===========================================================================
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.90"}', true);
insert into t select 'own_visit', public.submit_lead('Asha Own', '9777400001', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-own-kitchen-d190', p_consent => true, p_whatsapp_opt_in => true);
insert into t select 'plain_visit', public.submit_lead('Bina Plain', '9777400002', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'web-dec', p_consent => true);
reset role;
select is((select own_kitchen_id from public.leads where phone_hash = private.phone_hash('+919777400001')),
  '86000000-0000-4000-f000-000000000001'::uuid, 'a visit through the own link keeps that kitchen on the lead');
select is((select own_kitchen_id from public.leads where phone_hash = private.phone_hash('+919777400002')),
  null::uuid, 'a visit through the platform''s own channels keeps none');
select is((select m.kitchen_id from private.match_kitchens((select id from public.leads where phone_hash = private.phone_hash('+919777400002')), 1) m),
  '86000000-0000-4000-f000-000000000002'::uuid, 'without the own link the cheaper rival ranks first');
select is((select m.kitchen_id from private.match_kitchens((select id from public.leads where phone_hash = private.phone_hash('+919777400001')), 1) m),
  '86000000-0000-4000-f000-000000000001'::uuid, 'through the own link, that kitchen comes first whenever it can take the lead');
select ok((select v -> 'kitchens' from t where k = 'own_visit') @> '[{"kitchen_id": "86000000-0000-4000-f000-000000000001"}]',
  'so the own-link visitor''s shortlist always has it');
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.96"}', true);
select lives_ok($$ select public.submit_lead('Gita Poster', '9777400006', p_lat => 20.3553, p_lng => 85.8197, p_budget_paise => 7000,
  p_source => 'other', p_campaign => 'own-own-kitchen-d190', p_consent => true) $$, 'a platform poster given an own- code by mistake');
reset role;
select is((select own_kitchen_id from public.leads where phone_hash = private.phone_hash('+919777400006')),
  null::uuid, '...never makes an own-link visit: only plain website visits from the kitchen page count');

set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.91"}', true);
select lives_ok($$ select public.submit_lead('Asha Own', '9777400001', p_lat => 20.3553, p_lng => 85.8197, p_budget_paise => 7000,
  p_campaign => 'gads-dec', p_consent => true) $$, 'the same person comes back through an ad');
reset role;
select is((select own_kitchen_id from public.leads where phone_hash = private.phone_hash('+919777400001')),
  null::uuid, 'a later visit through the platform''s channels clears the own-link kitchen');
set local role service_role;
insert into t select 'own_visit2', public.submit_lead('Asha Own', '9777400001', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-own-kitchen-d190', p_consent => true, p_whatsapp_opt_in => true);
reset role;
select is((select own_kitchen_id from public.leads where phone_hash = private.phone_hash('+919777400001')),
  '86000000-0000-4000-f000-000000000001'::uuid, 'and the next visit through the own link sets it again');

-- ===========================================================================
-- 3. Picking the own-link kitchen on the website: the kitchen's own customer
-- ===========================================================================
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.92"}', true);
insert into t select 'own_pick', public.lead_choose((select v ->> 'token' from t where k = 'own_visit2'), '86000000-0000-4000-f000-000000000001');
insert into t select 'plain_pick', public.lead_choose((select v ->> 'token' from t where k = 'plain_visit'), '86000000-0000-4000-f000-000000000001');
reset role;
select is((select v - 'phone_last4' from t where k = 'own_pick'), (select v - 'phone_last4' from t where k = 'plain_pick'),
  'picking answers the same whoever brought the visitor');
insert into t select 'own_confirm', jsonb_build_object('token', substring(o.payload ->> 'url' from '/find/confirm/(.+)$'))
from public.notifications_outbox o join public.leads l on l.id = o.recipient_id
where o.template = 'lead_confirm' and l.phone_hash = private.phone_hash('+919777400001');
insert into t select 'plain_confirm', jsonb_build_object('token', substring(o.payload ->> 'url' from '/find/confirm/(.+)$'))
from public.notifications_outbox o join public.leads l on l.id = o.recipient_id
where o.template = 'lead_confirm' and l.phone_hash = private.phone_hash('+919777400002');
select set_config('request.jwt.claims', '{"role":"anon"}', true);
set local role anon;
insert into t select 'own_customer', public.lead_confirm((select v ->> 'token' from t where k = 'own_confirm'));
insert into t select 'plain_customer', public.lead_confirm((select v ->> 'token' from t where k = 'plain_confirm'));
reset role;
select is((select c.source || '/' || c.platform_sourced || '/' || c.billing_mode from public.customers c
           where c.id = (select (v ->> 'customer_id')::uuid from t where k = 'own_customer')),
  'web/false/prepaid', 'the own-link visitor is the kitchen''s own customer (prepaid, like every website trial)');
select is((select c.source || '/' || c.platform_sourced || '/' || c.billing_mode from public.customers c
           where c.id = (select (v ->> 'customer_id')::uuid from t where k = 'plain_customer')),
  'platform/true/prepaid', 'a visitor the platform brought to the same kitchen stays the platform''s customer');
select is((select status::text from public.subscriptions where customer_id = (select (v ->> 'customer_id')::uuid from t where k = 'own_customer')),
  'trial', 'with a trial subscription, like every website pick');
select is((select count(*) from public.notifications_outbox where template = 'own_link_customer' and channel = 'whatsapp'
           and recipient_type = 'member' and payload ->> 'customer_id' = (select v ->> 'customer_id' from t where k = 'own_customer')),
  2::bigint, 'the owner and the manager are told: a new customer through their own link');
select is((select count(*) from public.notifications_outbox where template = 'new_platform_customer'
           and kitchen_id = '86000000-0000-4000-f000-000000000001' and payload ->> 'customer_name' = 'Asha Own'), 0::bigint,
  'and not that the platform brought them');
select is((select count(*) from public.notifications_outbox where template = 'new_platform_customer' and channel = 'whatsapp'
           and kitchen_id = '86000000-0000-4000-f000-000000000001' and payload ->> 'customer_name' = 'Bina Plain'), 2::bigint,
  'the platform''s customer is announced as before (the owner, and the manager''s copy)');
select is((select e.detail ->> 'own_link' from public.lead_events e join public.leads l on l.id = e.lead_id
           where l.phone_hash = private.phone_hash('+919777400001') and e.event = 'chose_kitchen'), 'true',
  'the funnel log records that the own link brought them');
select is((private.payment_link_record((select (v ->> 'customer_id')::uuid from t where k = 'own_customer'), 2, null) ->> 'commission_paise')::integer,
  0, 'no platform commission on the kitchen''s own customer, whatever the rate');
select is((private.payment_link_record((select (v ->> 'customer_id')::uuid from t where k = 'plain_customer'), 2, null) ->> 'commission_paise')::integer,
  1800, 'the platform''s customer of the same kitchen pays the rate (10% of 2 × ₹90)');

-- ===========================================================================
-- 4. Through one kitchen's link, but another kitchen picked: the platform's customer
-- ===========================================================================
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.93"}', true);
insert into t select 'other_visit', public.submit_lead('Chandni Other', '9777400003', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-own-kitchen-d190', p_consent => true);
insert into t select 'other_pick', public.lead_choose((select v ->> 'token' from t where k = 'other_visit'), '86000000-0000-4000-f000-000000000002');
reset role;
insert into t select 'other_confirm', jsonb_build_object('token', substring(o.payload ->> 'url' from '/find/confirm/(.+)$'))
from public.notifications_outbox o join public.leads l on l.id = o.recipient_id
where o.template = 'lead_confirm' and l.phone_hash = private.phone_hash('+919777400003');
set local role anon;
insert into t select 'other_customer', public.lead_confirm((select v ->> 'token' from t where k = 'other_confirm'));
reset role;
select is((select c.kitchen_id || '/' || c.source || '/' || c.platform_sourced from public.customers c
           where c.id = (select (v ->> 'customer_id')::uuid from t where k = 'other_customer')),
  '86000000-0000-4000-f000-000000000002/platform/true',
  'a visitor who came through one kitchen''s link but picked another kitchen is the platform''s customer');

-- ===========================================================================
-- 5. Other channels leave the own-link kitchen alone; any conversion into it is the kitchen's own
-- ===========================================================================
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.94"}', true);
select lives_ok($$ select public.submit_lead('Dev Bot', '9777400004', p_lat => 20.3553, p_lng => 85.8197, p_budget_paise => 7000,
  p_campaign => 'own-own-kitchen-d190', p_consent => true) $$, 'a visit through the own link');
reset role;
select lives_ok($$ select private.upsert_lead('+919777400004', 'whatsapp', 'ig-dec', null, '{"name": "Dev Bot"}', true, true) $$,
  'then a WhatsApp enquiry from the same number');
select is((select own_kitchen_id from public.leads where phone_hash = private.phone_hash('+919777400004')),
  '86000000-0000-4000-f000-000000000001'::uuid, 'other channels leave the own-link kitchen as it was');
insert into t select 'bot_customer', private.convert_lead((select id from public.leads where phone_hash = private.phone_hash('+919777400004')),
  '86000000-0000-4000-f000-000000000001', null, 'whatsapp');
select is((select c.source || '/' || c.platform_sourced from public.customers c
           where c.id = (select (v ->> 'customer_id')::uuid from t where k = 'bot_customer')),
  'web/false', 'converting into that kitchen another way (here the WhatsApp bot) makes the kitchen''s own customer too');

-- ===========================================================================
-- 6. The own link still needs the kitchen to take customers through the platform
-- ===========================================================================
update public.kitchens set accepts_platform_leads = false where id = '86000000-0000-4000-f000-000000000001';
set local role service_role;
select set_config('request.headers', '{"x-tiffin-client-ip":"192.0.2.95"}', true);
insert into t select 'closed_visit', public.submit_lead('Esha Closed', '9777400005', p_lat => 20.3553, p_lng => 85.8197,
  p_budget_paise => 7000, p_campaign => 'own-own-kitchen-d190', p_consent => true);
reset role;
select ok(not ((select v -> 'kitchens' from t where k = 'closed_visit') @> '[{"kitchen_id": "86000000-0000-4000-f000-000000000001"}]')
          and (select v -> 'kitchens' from t where k = 'closed_visit') @> '[{"kitchen_id": "86000000-0000-4000-f000-000000000002"}]',
  'a kitchen not taking customers through the platform is not offered, even through its own link; the visitor sees the kitchens nearby');
update public.kitchens set accepts_platform_leads = true where id = '86000000-0000-4000-f000-000000000001';

-- ===========================================================================
-- 7. The alert's push and in-app text, and the new column stays out of the API
-- ===========================================================================
select is(private.member_alert_text('own_link_customer',
    '{"customer_name": "Asha Own", "area": "Patia", "plan_name": "Own Veg Lunch", "trial_meals": 2}', 'Own Kitchen'),
  jsonb_build_object('title', 'New customer from your link',
    'body', 'Asha Own (Patia), Own Veg Lunch, trial of 2 meals. Your own customer: no platform commission.', 'path', '/customers',
    'kitchen_name', 'Own Kitchen'),
  'push and in-app text of own_link_customer');
select set_config('request.jwt.claims', '{"sub":"f3000000-0000-4000-f000-000000000001","role":"authenticated"}', true);
set local role authenticated;
select throws_ok($$ select own_kitchen_id from public.leads limit 1 $$, '42501', null,
  'the own-link kitchen of a lead is not readable through the API (no column grant)');
reset role;

-- ===========================================================================
-- 8. Erasing the customer takes their name out of the alert (customers_erased_alerts)
-- ===========================================================================
update public.customers set deleted_at = private.now() where id = (select (v ->> 'customer_id')::uuid from t where k = 'own_customer');
select is((select count(*) from public.notifications_outbox where template = 'own_link_customer'
           and payload ->> 'customer_id' = (select v ->> 'customer_id' from t where k = 'own_customer')
           and payload ->> 'customer_name' = 'Deleted customer'), 2::bigint,
  'erasing the customer takes their name out of the owner''s and the manager''s alerts');

select * from finish();
rollback;
