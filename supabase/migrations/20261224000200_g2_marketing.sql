-- G2 (D-193): sales and marketing on mobile.
--
-- A kitchen's Google review link. The owner pastes the link Google gives a business profile
-- ("Ask for reviews"); the app's customer screen then offers "Ask for a Google review", which opens
-- the owner's own WhatsApp with a message to that customer. Nothing is sent by the platform, so it
-- works in Phase 1 (customer_whatsapp off).
--
-- Written like the other public-profile fields: a column grant, and the kitchens_update policy keeps
-- it to the kitchen's own owner (an owner-only setting, D-156); kitchens_audit records changes.
-- Only https Google links are stored (same rule as googleReviewUrl in @tiffin/core): the app puts
-- this link in messages to customers, so it must never point anywhere else.
alter table public.kitchens add column google_review_url text
  constraint kitchens_google_review_url_check check (
    google_review_url is null
    or (length(google_review_url) <= 320
        and google_review_url ~ '^https://(g\.page|maps\.app\.goo\.gl|goo\.gl|search\.google\.com|(www\.|maps\.)?google\.(com|co\.in))/[^[:space:]<>"'']+$')
  );

comment on column public.kitchens.google_review_url is
  'Google Business Profile review link (https Google link only); owner-only setting, sent by the owner from their own WhatsApp (G2).';

grant update (google_review_url) on public.kitchens to authenticated;
