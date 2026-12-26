-- G2 (D-193): the kitchen's Google review link. Only the kitchen's own owner sets it (managers,
-- accountants, staff, riders and other kitchens cannot), only https Google links are stored, and
-- changes are audited.
begin;
create extension if not exists pgtap with schema extensions;
select plan(18);

-- The column exists and is in the owner's column grant.
select has_column('public', 'kitchens', 'google_review_url', 'kitchens has a Google review link');
select ok(has_column_privilege('authenticated', 'public.kitchens', 'google_review_url', 'UPDATE'), 'members can try to update it (RLS decides who)');
select ok(not has_column_privilege('anon', 'public.kitchens', 'google_review_url', 'UPDATE'), 'anon cannot');

-- Owner of kitchen A sets it.
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000001","role":"authenticated"}', true);
update public.kitchens set google_review_url = 'https://g.page/r/CbX1abc_DEF-123/review' where id = '10000000-0000-4000-a000-00000000000a';
select is((select google_review_url from public.kitchens where id = '10000000-0000-4000-a000-00000000000a'),
  'https://g.page/r/CbX1abc_DEF-123/review', 'the owner sets the review link');

-- Everyone else in kitchen A: the update matches no row (exact-owner policy).
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000110","role":"authenticated"}', true);
update public.kitchens set google_review_url = 'https://maps.app.goo.gl/manager' where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000111","role":"authenticated"}', true);
update public.kitchens set google_review_url = 'https://maps.app.goo.gl/accountant' where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000002","role":"authenticated"}', true);
update public.kitchens set google_review_url = 'https://maps.app.goo.gl/staff' where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000003","role":"authenticated"}', true);
update public.kitchens set google_review_url = 'https://maps.app.goo.gl/rider' where id = '10000000-0000-4000-a000-00000000000a';
-- The owner of kitchen B cannot change kitchen A's link.
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000011","role":"authenticated"}', true);
update public.kitchens set google_review_url = 'https://maps.app.goo.gl/other' where id = '10000000-0000-4000-a000-00000000000a';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000001","role":"authenticated"}', true);
select is((select google_review_url from public.kitchens where id = '10000000-0000-4000-a000-00000000000a'),
  'https://g.page/r/CbX1abc_DEF-123/review', 'manager, accountant, staff, rider and another kitchen''s owner cannot change it');

-- Members can read it (the customer screen builds the message from it); other kitchens cannot.
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000110","role":"authenticated"}', true);
select is((select google_review_url from public.kitchens where id = '10000000-0000-4000-a000-00000000000a'),
  'https://g.page/r/CbX1abc_DEF-123/review', 'a manager reads it');
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000011","role":"authenticated"}', true);
select is((select count(*)::int from public.kitchens where id = '10000000-0000-4000-a000-00000000000a'), 0, 'another kitchen does not see it');

-- Anon: no access.
reset role;
set local role anon;
select throws_ok($$ update public.kitchens set google_review_url = 'https://g.page/r/anon' where id = '10000000-0000-4000-a000-00000000000a' $$,
  '42501', null, 'anon cannot update kitchens');
reset role;

-- Only https Google links.
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-a000-000000000001","role":"authenticated"}', true);
select throws_ok($$ update public.kitchens set google_review_url = 'http://g.page/r/abc/review' where id = '10000000-0000-4000-a000-00000000000a' $$,
  '23514', null, 'http is refused');
select throws_ok($$ update public.kitchens set google_review_url = 'https://g.page.evil.in/r/abc' where id = '10000000-0000-4000-a000-00000000000a' $$,
  '23514', null, 'a look-alike host is refused');
select throws_ok($$ update public.kitchens set google_review_url = 'https://www.google.com' where id = '10000000-0000-4000-a000-00000000000a' $$,
  '23514', null, 'a bare host is refused');
select throws_ok($$ update public.kitchens set google_review_url = 'https://www.google.com/maps "><script>' where id = '10000000-0000-4000-a000-00000000000a' $$,
  '23514', null, 'spaces, quotes and angle brackets are refused');
select throws_ok($$ update public.kitchens set google_review_url = 'https://g.page/' || repeat('a', 306) where id = '10000000-0000-4000-a000-00000000000a' $$,
  '23514', null, 'over 320 characters is refused');
select lives_ok($$ update public.kitchens set google_review_url = 'https://g.page/' || repeat('a', 305) where id = '10000000-0000-4000-a000-00000000000a' $$,
  '320 characters is fine');
select lives_ok($$ update public.kitchens set google_review_url = 'https://search.google.com/local/writereview?placeid=ChIJ1234' where id = '10000000-0000-4000-a000-00000000000a' $$,
  'a writereview link is stored');
select lives_ok($$ update public.kitchens set google_review_url = null where id = '10000000-0000-4000-a000-00000000000a' $$,
  'the owner can remove it');
reset role;

-- Audited (kitchens_audit): each change of the link is one audit row, by the owner.
select is((select array_agg(after ->> 'google_review_url' order by id) from public.audit_log
           where table_name = 'kitchens' and row_id = '10000000-0000-4000-a000-00000000000a' and action = 'UPDATE'
             and (after ->> 'google_review_url') is distinct from (before ->> 'google_review_url')),
  array['https://g.page/r/CbX1abc_DEF-123/review', 'https://g.page/' || repeat('a', 305), 'https://search.google.com/local/writereview?placeid=ChIJ1234', null],
  'every change of the review link is in the audit log (refused ones are not)');
select is((select array_agg(distinct actor_id::text) from public.audit_log
           where table_name = 'kitchens' and row_id = '10000000-0000-4000-a000-00000000000a' and action = 'UPDATE'
             and (after ->> 'google_review_url') is distinct from (before ->> 'google_review_url')),
  array['00000000-0000-4000-a000-000000000001'], 'all by the owner');

select * from finish();
rollback;
