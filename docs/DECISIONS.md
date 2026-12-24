# Decisions

Defaults chosen during the build, and questions still open for the product owner. **⏳ PENDING** means I picked a default so work could continue, but it needs your confirmation. Changing a pending decision later is cheap until the milestone that depends on it starts.

| ID | Decision | Status | Affects |
|---|---|---|---|
| D-001 | Greenfield build | Assumed | — |
| D-002 | Billing model: prepaid meal balance | ⏳ PENDING | M2, M3 |
| D-003 | Razorpay Route, confirm merchant-of-record | ⏳ PENDING | M3 |
| D-004 | OTP delivery channel | Resolved by D-126 (owner, 2026-11-06) | Pilot |
| D-005 | FSSAI gates public listing, not OS use | ⏳ PENDING | M1, M7 |
| D-006 | Vendor app languages | ⏳ PENDING | M1+ |
| D-007 | Slots: lunch and dinner only | ⏳ PENDING | M2 |
| D-008 – D-028 | Technical defaults | Decided | — |
| D-031 | Phone-close rule (superseded by D-116: vendor changes use the real cutoff) | Superseded | M2 |
| D-033 | Trial subscriptions get no meals | ⏳ PENDING | M2, M7 |
| D-035 | Cancellation defaults to today + notice days | ⏳ PENDING | M2, M3 |
| D-029 – D-042 | Daily-engine defaults (M2) | Decided | — |
| D-048 | When subscriptions go low balance, suspended, or cancelled after the grace period | ⏳ PENDING | M3 |
| D-049 | How often low-balance and dues reminders go out | ⏳ PENDING | M3, M4 |
| D-056 | New customers start at zero balance, so onboarding needs opening balances | ⏳ PENDING | M3 |
| D-043 – D-055 | Money defaults (M3) | Decided | — |
| D-057 | Odia and Hindi bot/page texts are drafts | ⏳ PENDING (native review) | M4 |
| D-058 | AI fallback model and when it runs | ⏳ PENDING | M4 |
| D-060 | Inbox is owner-only (staff excluded) | ⏳ PENDING | M4 |
| D-059, D-061 – D-066 | WhatsApp defaults (M4) | Decided | — |
| D-067 | Route optimiser: built-in, VROOM optional | ⏳ PENDING (VPS) | M5 |
| D-068 | No maps API key needed yet | ⏳ PENDING | M5, M7 |
| D-069 | Rider calls: reveal on tap, logged (no virtual numbers) | ⏳ PENDING | M5 |
| D-070 | Delivery code in the "on the way" message | ⏳ PENDING (Meta category) | M5 |
| D-071 – D-076 | Rider-mode defaults (M5) | Decided | — |
| D-077 | Build through all milestones without stopping | Your instruction | M5+ |
| D-078 | Matching rules and ranking weights | ⏳ PENDING | M7 |
| D-079 | Paid trial: per-kitchen trial meals at plan price | ⏳ PENDING | M7 |
| D-081 | WhatsApp leads count as opted in for follow-ups | ⏳ PENDING | M7 |
| D-080, D-082 – D-086 | Acquisition defaults (M7) | Decided | — |
| D-087 | Staff can record supplier bills but not see dues or costs | ⏳ PENDING | M6 |
| D-088 – D-091 | Inventory defaults (M6) | Decided | — |
| D-092 | Monitoring without vendor SDKs (Sentry envelopes, optional PostHog) | Decided | M8 |
| D-093 | Backups: Supabase backups + portable dump + monthly restore drill | Decided | M8 |
| D-094 | Play Store via EAS, internal track first | ⏳ PENDING (accounts) | M8 |
| D-095 | Odisha food calendar dates are approximate drafts | ⏳ PENDING (verify dates) | P5 |
| D-099 | First complaint credited with 1 free meal (kitchen's cost; opt-in since D-119) | ⏳ PENDING | P5 |
| D-101 | Rain/heat thresholds and delivery windows | ⏳ PENDING | P5 |
| D-105 | Commission only on online payments of platform customers, rounded down | ⏳ PENDING (legal/tax) | P6 |
| D-106 | Kitchen switching: platform customers only, admin approves, flag off | ⏳ PENDING | P6 |
| D-096 – D-098, D-100, D-102 – D-104, D-107 – D-112 | P5/P6 defaults | Decided | P5, P6 |
| D-119 – D-125 | Vendor-first wave 1 defaults (safe defaults, don't-charge credit, changes after lock, undo, lock job, addresses, closures) | Decided | Wave 1 |
| D-126 | Login codes: WhatsApp through Twilio first, SMS after DLT; Telnyx via the Send SMS hook | Decided (owner: providers) | Wave 2 |
| D-127 | Who may create a login (signup policy): open today; invited/approved numbers or CAPTCHA proposed | ⏳ PENDING | Before the first hosted login |
| D-128 – D-130 | Held-back apps (server record of refused rider actions, photos shrunk before queueing, Odia/Hindi drafts) | Decided | Held-back apps |
| D-131 – D-138 | Wave 4 defaults (approval gate, non-Latin kitchen names, admin actions log, phone change / ownership / admins, dated plan prices, phoned-in complaints, export and close requests, support contact) | Decided | Wave 4 |
| D-139 – D-145 | Wave 4 review fixes (proven phone, owner basis in good standing, pending phone changes, exact owner, approval-aware vendor messages, dues todo, logged signup switch) | Decided | Wave 4 |
| D-146 – D-155 | Phase 2 hardening (delivery codes, referral links, AI caps, failed payment links, lead-intake keys, mock ad conversions, escalations, unticked boxes, template pack, review fixes) | Decided | Phase 2 |
| D-156 | Vendor-first wave 2 defaults (manager and accountant roles, monthly rupee ledger and billing-mode switch, payment void/backdate/idempotency, shared phones, rider change requests, outbox expiry and phase flags) | Decided | Wave 2 |
| D-157 | Held-back DB items (billing-aware customer messages, chunked idempotent import, outbox states with `mock`, stuck-row sweep, status callbacks) | Decided | Held-back DB |
| D-158 – D-166 | Vendor-first wave 3 ops defaults (engine health, Freeze now, lean audit, erasure, retention, deploy/restore, lead erasure, staging-copy jobs, ops-health key) | Decided | Wave 3 |
| D-167 – D-179 | Vendor-first wave 3 riders defaults (default rider, routes by area, stop credits and corrections, cash handover, owner push alerts and in-app list, minimum app version, review fixes) | Decided | Wave 3 |
| D-180 – D-187 | Vendor-first wave 3 safety defaults (phase flags in screens and entry points, vendor terms and DPA, revocable customer-page links, public forms, refund claims, Route transfers, verified vs listed, client IP) | Decided | Wave 3 |
| D-188 | Marketplace needs customer WhatsApp (website pick confirmed on WhatsApp; merge decision) | Decided (owner may choose the alternative) | Wave 3 merge |

---

## Product decisions (need your confirmation)

### D-001 Greenfield
The folder and repo were empty at audit time (see `docs/AUDIT.md`). You said "start the work" without pointing to earlier code, so the build starts fresh. If earlier work turns up, I'll reconcile it.

### D-002 Billing model ⏳ PENDING (blocks M2/M3 design)
- **Source of truth:** the prepaid meal balance (Σ `balance_entries.meals`). `subscriptions.end_date` is optional and informational only.
- **Pauses:** meals simply aren't consumed during a pause. That covers "pause auto-extends", so "credit instead" doesn't need its own mechanism.
- **No monthly postpaid (khata) customers in v1.** "Credit up to N meals" (`kitchen_settings.credit_limit_meals`, default 0) is the only way to go negative.
- **Refund valuation:** first-in-first-out (FIFO) across recharges at their actual price per meal.
- **Add-ons:** rupee-only balance entries; unpaid amounts become dues.

**Your call:** do pilot vendors need monthly pay-later billing? Is FIFO refund pricing acceptable?

### D-003 Razorpay Route ⏳ PENDING (before M3)
- Keep Route linked accounts as specified.
- Before M3, get written confirmation from Razorpay on two points: who is merchant of record, and whether Subscriptions (UPI Autopay) work with Route transfers.
- `kitchen_payout_accounts` holds one linked account per kitchen. Only platform/service code can write to it.

### D-004 OTP delivery (resolved by D-126)
- **Local development:** fixed test OTP `123456` for seed numbers (`supabase/config.toml [auth.sms.test_otp]`). No SMS is sent.
- **Production proposal:**
  - WhatsApp OTP through Supabase's Send SMS hook (needs a Meta authentication template).
  - SMS fallback through MSG91 or Twilio. This needs TRAI DLT registration; start it now, as it takes 1–3 weeks.

### D-005 FSSAI gating ⏳ PENDING
- Any kitchen can use the OS privately (`kitchens.status = 'draft'`).
- Being **listed** (`status = 'active'`, needed for public profile pages and platform leads) requires a 14-digit FSSAI number. A database check constraint enforces this.
- Only platform admins change status.

### D-006 Languages ⏳ PENDING
- Every vendor-facing string goes through translation keys:
  - mobile: `apps/mobile/src/i18n`;
  - web: still English literals, moving to keys when Odia is added.
- English ships first. The Odia and Hindi dictionaries exist but are empty (they fall back to English) until a native speaker writes and reviews them. I won't machine-translate vendor-facing text.
- Update 2026-11-06: draft Odia and Hindi texts now exist behind an explicit language picker, marked as drafts (D-130). They still need the native speaker's review before a vendor uses them.

### D-007 Meal slots ⏳ PENDING
- `meal_slot` enum is `lunch | dinner`.
- Breakfast can be added with one migration (enum value plus `cutoff_breakfast*` columns).
- **Your call:** do pilot vendors serve breakfast?

### D-012 Vendor-facing wording ⏳ PENDING review
These are drafts, all in English:
- error messages (`apps/web/src/lib/errors.ts`, `apps/mobile/src/i18n/en.ts`);
- consent text ("The customer agreed to be contacted by my kitchen about their tiffin…");
- import messages (`packages/core/src/import.ts`).

They need your review before the pilot.

### D-024 Default kitchen policy settings ⏳ PENDING
Each kitchen can change these in Settings. Please confirm the defaults:

| Setting | Default | Source |
|---|---|---|
| Low-balance alert | 3 meals | Spec |
| Credit limit | 0 meals | — |
| Grace days before auto-cancel | 7 | My pick |
| Cancellation notice | 1 day | My pick |
| Phone requests close | 19:00 IST | Spec ("phone pauses close at 7 pm") |

### D-020 Consent ⏳ legal check before launch
- When adding or importing customers, the vendor confirms that the customers agreed to be contacted. This is stored as `consents` rows (`basis = vendor_attested`).
- WhatsApp opt-in is separate (`customers.whatsapp_opt_in`). It stays false until the customer replies to an opt-in template (M4).
- Model: the vendor is the data fiduciary for its own customers, and we are the processor. Needs a DPDP legal check.

---

## Technical decisions (decided; change on request)

### D-008 Customer magic link (M4)
Supabase magic links are email-only. We'll issue our own tokens: random, stored hashed, expiring, scoped to one customer. Customer pages call `SECURITY DEFINER` RPCs that validate the token. Customers get no `auth.users` row.

### D-009 Phone numbers
- **Storage:** normalised to `+91XXXXXXXXXX` and stored in three columns:
  - `phone_enc`: pgcrypto `pgp_sym_encrypt`, keyed by Vault secret `phone_encryption_key`;
  - `phone_hash`: HMAC-SHA256, keyed by Vault secret `phone_hash_key`, used for lookups and uniqueness;
  - `phone_last4`: for masking.
- **Who sees what:**
  - Owners see the full number through `customers_v.phone`.
  - Staff see `+91 ••••••1234`.
  - Riders see no customers in M1 (their stop list comes in M5).
  - Admins see masked numbers. `reveal_customer_phone()` shows a full number and is always written to `audit_log`.
- **Limit:** owner, staff and rider phones in `auth.users` stay plaintext, as Supabase stores them.

### D-010 Hiding columns per role
RLS filters rows, not columns, so:
- Phone ciphertext columns are not granted to API roles at all (column-level `GRANT`).
- Apps read customers through `customers_v` (`security_invoker`).
- All customer writes go through RPCs (`create_customer`, `update_customer`, `import_customers`, `erase_customer`).

### D-011 Fail-closed grants
Default privileges for `anon` and `authenticated` are revoked, so every table and function grant is explicit. A new table is invisible to the API until a migration grants access.

### D-013 Maps
- The web address pin uses Leaflet with OpenStreetMap tiles. That's for development only: OSM's tile policy doesn't allow production use at scale.
- Production tiles and geocoding (Ola Maps or Google, per spec) need an API key and a cost decision. They'll go behind an adapter.

### D-014 Plan days
The spec's `plans.days_per_week` is ambiguous about which days, so `plans.days_of_week smallint[]` (ISO days) is stored and `days_per_week` is generated from it.

### D-015 Money
All amounts are integers in paise (`price_per_meal_paise`), with no floats. `packages/core/src/money.ts` handles formatting and parsing.

### D-016 Cutoffs
- Stored as IST wall-clock `time` plus a `*_prev_day` flag:
  - lunch: 21:00, previous day;
  - dinner: 12:00, same day.
- `packages/core/src/time.ts::cutoffInstant()` converts to UTC. India has no daylight saving time, so IST is a fixed +05:30.

### D-017 Tables per milestone
M1 creates the tenancy, customer, plan, import and audit tables. Each later milestone adds its own tables in its own migrations, together with the logic and tests that use them.

### D-018 Web app shape
- One Next.js 16 app: vendor dashboard at `/`, customer pages at `/c` (M4), admin at `/admin`.
- Cache Components is **off**: every page is per-user, so pages render per request with the caller's Supabase session, and RLS applies to every query.

### D-019 Kitchen status
`draft` (private) → `active` (listed) → `suspended`. Only platform admins change it, through `set_kitchen_status()`.

### D-021 Team invites
- The owner invites staff or riders by phone.
- If the person already has an account, they're added immediately. Otherwise a `member_invites` row is created, and `claim_invites()` turns it into a membership after their first OTP login. Both apps call it on login.
- The owner role can't be invited, changed or removed (no ownership transfer in v1).

### D-022 Staff and rider visibility
- Staff can see customer names, addresses, diet and notes (needed for packing), but not phone numbers, plans, prices or subscriptions.
- Riders see nothing about customers until M5 gives them today's stops.
- Managers and accountants (D-117, D-119): managers see what owners see except the owner-only areas; accountants see customer names with masked phones, plans, subscriptions and money, nothing else.

### D-023 Data erasure
- `erase_customer()` scrubs name, phone, notes and address details. It keeps the row so payment records (M3) stay consistent.
- It's refused while a non-cancelled subscription exists.

### D-025 Import
- At most 2,000 rows per batch.
- File types: `.xlsx` and `.csv`. Legacy `.xls` is rejected with instructions to re-save.
- Dates are read as dd/mm/yyyy (Indian convention). Excel serial dates are handled.
- Rows with a plan create `active` subscriptions starting on the given date, or today if none is given.
- Each row runs in its own savepoint, so bad rows never block good ones. The raw row is stored without the phone number.

### D-026 Subscription status in M1
New subscriptions start as `trial` or `active` only (enforced by a trigger). Every other transition belongs to the daily engine (M2) and will be logged there.

### D-027 Toolchain
- pnpm workspaces + Turborepo.
- TypeScript 5.9 pinned across packages.
- Next.js 16.4 (`proxy.ts` replaces middleware).
- Expo SDK 58 with Expo Router (`src/app`).
- Supabase CLI as a pinned dev dependency.

### D-028 Mobile session storage
Supabase session tokens are kept in AsyncStorage, as Supabase's React Native guide recommends. Moving the refresh token to SecureStore can be reconsidered in the M8 security review.

---

## Daily engine (M2)

### D-029 Balance-driven statuses wait for M3
- The lock posts one `meal` entry per counted order from day one, so the ledger is right from the start.
- *Active → Low balance → Suspended* only makes sense once recharges exist, so those transitions arrive in M3. Until then balances can go negative and nobody is auto-suspended.
- The seed gives active customers an opening balance of 40 meals (`adjust` entries).

### D-030 What "late = charged" means
- A skip or pause that lands after the meal's cutoff is accepted. The meal stays in the locked count and its `meal` entry is posted (charged). It's marked `skipped` + `charged`, so the packing list shows "don't deliver".
- A meal that was already skipped on time is never charged by a later request.
- A late address change is still applied to meals that haven't left the kitchen, with no charge. Since wave 1 (D-121) it also applies to a meal already out with the rider while the stop is still pending.
- Since D-116 the vendor can tick "don't charge" on a late skip: see D-120.

### D-031 Phone-close rule (superseded by D-116 / D-120 on 2026-11-06)
- **No longer applies.** Vendor-entered changes now use the slot's real cutoff like every other channel. `kitchen_settings.phone_pause_close_time` is kept (unused) so older app builds that save the settings form keep working. The text below is the original rule, kept for history.
- The spec says "phone pauses close at 7 pm, WhatsApp stays open until cutoff". Implementation:
  - Changes the vendor enters (`channel = vendor`) count as late once it's past `kitchen_settings.phone_pause_close_time` (default 19:00) on the evening before service, or past the slot cutoff if that's earlier.
  - WhatsApp and web changes use the slot cutoff.
- The vendor sees the charge in the preview and can **waive** it, but only while the slot itself is still open. Once the count is frozen, a late change is always charged. Waivers are recorded (`late_waived`).
- **Your call:** charge or waive by default? Should the rule also apply to dinner (it currently closes 7 pm the evening before)?

### D-032 Resume semantics
A resume ends every skip or pause requested before it that had already started by the resume date, for dates on or after the resume date and, if the resume has an end date, up to that date (wave 1). A future skip (for a date after the resume date) stays; to cancel one specific skip or pause, use Undo (D-122).

### D-033 Trial subscriptions ⏳ PENDING
Following the spec literally, meals are generated only for Active and Low balance (and Paused, for the days after the pause). A **trial gets no meals** until it becomes Active (payment, M3/M7). If pilot vendors run free or cash trials, I can generate meals for trials too.

### D-034 Paused status
- A subscription is `paused` while a pause covers today (all its meals). The nightly job flips it to paused and back to active.
- A pause that starts in the future leaves the status `active`; its days just come out as skipped.

### D-035 Cancellation ⏳ PENDING
- **Default:** cancellation takes effect today + `notice_days` (default 1). The owner can pick an earlier date.
- `end_date` is set to the day before the effective date, and the nightly job sets `cancelled` once it passes. A cancellation effective today cancels immediately; meals already frozen stay.
- The pro-rata refund comes with M3.

### D-036 Production sheet delivery
- **Now:** the web `/sheet` page (print to PDF from the browser) and the mobile packing list.
- **M4:** the WhatsApp image/PDF and the owner's 22:00 summary. Both are already queued in `notifications_outbox` with dedupe keys, so the worker sends each once.
- The "one push at cutoff" needs `expo-notifications` and an EAS project ID (M4).

### D-037 to D-042 Engine mechanics
- **D-037 Stock:** stock deduction at lock is an M6 hook (no recipes yet).
- **D-038 Add-ons:** add-ons in counts arrive with priced add-ons in M3.
- **D-039 Test clock:** `private.now()` honours a simulated clock (`app.now`) only for direct `postgres` sessions (tests, seed). API roles always get the real time.
- **D-040 Empty slots:** every slot past its cutoff gets a snapshot, even with zero meals. That keeps "locked" visible and the lock idempotent.
- **D-041 Audit of the ledger:** `balance_entries` rows aren't copied into `audit_log` one by one. The ledger is immutable and carries `created_by` and `ref`. Changes, snapshots and menus are audited.
- **D-042 Generation:**
  - Orders cover 7 days ahead.
  - They're created immediately when a subscription, plan or kitchen schedule changes (triggers), plus nightly at 00:30 IST.
  - Reconciliation never touches a frozen (date, slot).

---

## Money (M3)

D-002 was still unanswered, so M3 uses its recommended answers:
- the meal balance is the source of truth;
- refunds are valued FIFO;
- no monthly postpaid billing, only the credit limit.

### D-043 Who can take money, and how
- **Online (Payment Links):** only when the kitchen has a verified Razorpay Route linked account. The whole amount transfers to that account, so we hold nothing.
- **Owner-entered:** cash, UPI to the vendor's own number, or bank transfer, with an optional receipt photo stored in the private `receipts` bucket, one folder per kitchen.
- **Rider cash at the door:** recorded against a meal order and *pending* until the owner confirms or marks it "not received".

### D-044 How many meals a payment buys
- **Payment links:** always N meals × the plan price.
- **Manual entries:** default to amount ÷ plan price, rounded down. The owner can type the meal count instead.
- Each purchase lot is valued at what was actually paid (amount ÷ meals), so nothing is lost when the customer is refunded.

### D-045 How refunds are valued
- Meals are used up oldest purchase first.
- Unused meals are valued at the price of the lots they come from. Partial refunds take the oldest remaining meals, so later valuations stay consistent.
- Credits (free meals) are worth ₹0.
- An opening balance or positive adjustment is valued at the plan price.
- A `seq` column breaks ties when several entries share a timestamp.

### D-046 Refund on cancellation
- When a customer's **last** live subscription is cancelled, a pending refund for all unused meals is created automatically. The meals leave the balance at once.
- Meals already past their cutoff are locked (charged) first, so they're never both refunded and charged.
- The owner pays the refund out in cash, by UPI, or online.

### D-047 Which payment an online refund goes back to
- The most recent online payment that still has enough un-refunded amount to cover the refund. Route transfers are reversed (`reverse_all`).
- One refund is never split across several payments. If no single payment covers it, it's paid in cash or UPI.

### D-048 Balance-driven statuses ⏳ PENDING (policy)
| Change | When |
|---|---|
| Active → Low balance | Balance at or below `low_balance_meals` (3) |
| → Suspended | Balance at or below −`credit_limit_meals` (0) |
| Back to Active (or Low balance) | On recharge |
| Trial → Active | On first payment |
| Suspended → Cancelled | After `grace_days` (7) with no recharge |
| Unpaid trial → Cancelled | Once `start_date + grace_days` has passed |

Statuses are re-checked after every lock, payment, credit and refund, and nightly.

**Your call:** are 7 grace days, and the trial rule, right for pilots?

### D-049 Reminder cadence ⏳ PENDING
- **Low balance:** one reminder a day while the subscription is low.
- **Dues:** on day 1, 3 and 7 after the balance went negative.

Both are queued for WhatsApp, which arrives in M4. **Your call:** is a daily low-balance reminder too frequent?

### D-050 Razorpay modes
- `mock`: local only, no network. The mock pay page sends correctly signed events through the real webhook.
- `test`: needs `rzp_test_` keys.
- `live`: refused unless `RAZORPAY_ALLOW_LIVE=true`, which you approve explicitly.

### D-051 Setting up a kitchen's payout account
For now, KYC happens in the Razorpay dashboard and an admin pastes the `acc_…` id and KYC status (admin page). Creating linked accounts through the API comes with M8 onboarding.

### D-052 UPI Autopay is not built yet
Subscriptions with 24-hour pre-debit notices depend on the Route + Subscriptions answer (D-003). The "on autopay" metric reads 0% until then.

### D-053 Receipts
- A printable receipt page (`/print/receipt/[id]`).
- WhatsApp receipt, refund notice and refund receipt are queued in the outbox.

### D-054 Add-ons
Still deferred (see D-038).

### D-055 Payment links
- Links expire after 7 days.
- Razorpay's own SMS/email notifications are off. The vendor shares the link on WhatsApp (their own app now, the platform number from M4).
- The message wording is a draft (D-012).

### D-056 Opening balances are needed at onboarding ⏳ PENDING
- With a credit limit of 0, a customer with no balance is suspended at their first lock.
- Vendors enter existing customers' remaining meals through:
  - the import's "Opening balance (meals)" column;
  - "Credit / adjust → Opening balance" on the customer page;
  - or by recording a payment.
- **Your call:** should new kitchens default to a small credit limit (e.g. 2 meals) during the pilot instead?

---

## WhatsApp (M4)

### D-057 Bot and customer-page languages ⏳ PENDING (native review)
- English is the source text.
- I wrote the Odia and Hindi bot replies, customer-page labels and template texts so the three-language flow works end to end. They are **drafts**: a native speaker must review them before customers see them or templates are submitted to Meta.
- Vendor-facing screens stay English-only for now (D-006).

### D-058 AI fallback ⏳ PENDING
- **What it is for:** free text the deterministic bot didn't understand.
- **Model:** `claude-opus-5-5` by default, configurable with `ANTHROPIC_MODEL`.
- **Settings:** effort `low` (chat), structured JSON output (`reply`, `intent`, `handoff`), and Anthropic's server-side refusal fallback. A refusal hands the conversation to the kitchen.
- **Guardrails in code, not just the prompt:**
  - money negotiations (discounts, refunds, "free", compensation) never reach the model;
  - replies mentioning a price that isn't in the kitchen's data, or promising anything, are replaced by a hand-off.
- **Without `ANTHROPIC_API_KEY`:** a rule-based fallback answers a few FAQs (cutoff times, FSSAI number, plan price) and hands off everything else.
- **SDK:** pinned to `@anthropic-ai/sdk@0.137.0` (the 1.x line was 6 days old) and loaded only when a key is set.
- **Your call:** keep Opus 5.5, or use a cheaper model for this high-volume, simple job? That is a cost/quality decision I haven't made for you.

### D-059 One platform number, routing
- Customers are recognised by the hash of their phone number.
- A number that is a customer at several kitchens is asked which kitchen. The choice sticks for 12 hours, or comes from an invite code ("Hi maa-tarini-tiffin").
- Unknown numbers ~~get a polite generic reply~~ start the new-customer bot, or the vendor sign-up bot when they say they run a kitchen (M7, D-083).

### D-060 The inbox is owner-only ⏳ PENDING
- Conversations include balances and payments, and staff have no money access, so only owners see the inbox.
- **Your call:** should staff be able to see and answer messages, perhaps with money messages hidden?

### D-061 How the bot behaves
- **Priority order:** menu buttons, then keywords (English, Hindi, Odia), then the guardrails, then the AI fallback, then the kitchen inbox.
- **Changes:** an on-time skip is applied immediately. A late skip or pause is previewed with "will still be charged" and needs confirmation, so the customer is told before confirming.
- **Cancellations** always go to the kitchen, so refund terms are explained by a person.
- **While a conversation is with the kitchen**, the bot stays quiet except for "hi"/"menu", until the owner taps "Done, hand back to bot".

### D-062 Opt-in and the 24-hour window
- The bot asks for opt-in once, on the customer's first message.
- Business-initiated templates (receipts, reminders, the 7 pm nudge, announcements) go only to customers who opted in. Replies inside the 24-hour window go to anyone, because the customer wrote first.
- Opt-in and withdrawal are recorded in `consents`.
- Vendors move offline customers to WhatsApp with an invite link that opens a chat with the platform number and carries their kitchen code.

### D-063 Customer page links
- Random 256-bit tokens, stored only as a SHA-256 hash, valid 7 days, one customer each.
- Sent by the bot ("my page") or shared by the owner.
- The page works without a login: every RPC checks the token and is limited to that customer.
- Cancellations aren't possible from the page (they go to the kitchen); changes are recorded with channel `web`.

### D-064 Complaints
- **Created** from WhatsApp, the customer page, or by the vendor. Creating one hands the conversation to the kitchen and alerts the owner.
- **Escalation:** if there's no response within **2 hours**, the complaint escalates to the platform team (admin page).
- **Resolution:** the owner can add free-meal credits, linked to the complaint.
- **Grievance contact:** shown on the customer page (`NEXT_PUBLIC_GRIEVANCE_CONTACT`). The bot acknowledges every complaint immediately, well within the 48-hour rule.

### D-065 Announcements
- Owner-written and sent only to opted-in customers with a live subscription.
- Capped at **4 per kitchen per month** by default. The cap is a platform setting that owners can't change.
- Sent with the `kitchen_update_v1` template (marketing category, so Meta charges more for it).

### D-066 How outbound messages are sent
- `notifications_outbox` is drained by the `whatsapp-outbox` Edge Function. pg_cron starts it every minute through `pg_net`, using the Vault secrets `functions_base_url` and `service_role_key`; the inbox also starts it right after a reply.
- Failed sends retry with exponential backoff for up to 5 attempts.
- Messages to customers are logged in their conversation.

---

## Rider mode (M5)

### D-067 Route optimisation ⏳ PENDING (VROOM hosting)
- **Always available:** a built-in optimiser in Postgres (`private.tsp_order`: nearest neighbour, then 2-opt until no move improves). It runs in milliseconds for a kitchen's stops, needs no server, and is what the acceptance test checks.
- **VROOM (optional):** set `VROOM_URL` (Edge Function secret). "Optimise" on a route then asks VROOM and saves its order. By default we send VROOM a travel-time matrix computed from straight-line distances, so VROOM needs no OSRM road-routing server (heavy: it needs the Odisha road map). With `VROOM_USE_ROUTING=true` VROOM gets coordinates and uses its own router. If VROOM fails or times out, the built-in optimiser is used.
- **Never worse:** "Optimise" also improves the current saved order with 2-opt and keeps the shorter of the two results, so it can't make a route longer (fix found by the integration tests, migration `20261101000200`).
- **Not tested against a real VROOM server**: the image couldn't be pulled in this sandbox.
- **Your call:** run VROOM (plus OSRM if you want road distances) on your VPS now, or stay on the built-in optimiser for the pilot? With 10–80 stops in 3 km the difference is small.

### D-068 Maps and geocoding ⏳ PENDING
- v1 needs no maps API key. Locations come from the vendor's map pin (Leaflet + OpenStreetMap) and WhatsApp location shares; distances are computed from coordinates.
- Navigation opens Google Maps with a directions link (`travelmode=two-wheeler`), which needs no key.
- An Ola Maps or Google key is only needed for typed-address search (geocoding), useful for lead intake (M7). OSM tiles are fine for low traffic; a production tile provider is D-013.

### D-069 Rider calls ⏳ PENDING
- The rider sees `XXXXXX1234`. Tapping Call fetches the real number only for their own pending stop on a run that is out (today), writes an `ACCESS` row to `audit_log`, and opens the dialer, so the number is visible in the phone's call log.
- True masking (a virtual number that bridges the call) needs a telephony provider such as Exotel or Knowlarity, which costs per minute.
- **Your call:** is reveal-on-tap acceptable for the pilot?

### D-070 Proof of delivery ⏳ PENDING (Meta category)
- Starting a run sends each customer `on_the_way_v1` with a 4-digit code. The rider types the code to deliver; wrong codes online are rejected (5 tries, then photo).
- Customers who haven't opted in to WhatsApp get no code, so the rider takes a photo (stored in the private `proofs` bucket, readable by the owner). "Deliver without proof" exists but lowers the proof rate (goal: 90% of stops proved).
- Offline, the code can't be checked on the phone (the phone never holds it); it is recorded and checked at sync, and a wrong one is flagged for the owner.
- **Meta:** a template carrying a code might be re-categorised as "authentication". Check when submitting.

### D-071 Failed deliveries
- Customer-side reasons (not home, wrong address, refused, phone unreachable) keep the meal charged.
- Kitchen-side reasons (food late, food problem, meal missing, vehicle or rider problem; the vendor's riders are the vendor's responsibility) post a `credit` balance entry for the meals at the price they were charged, and the customer gets `delivery_credit_v1`.
- "Other" needs a note and gives no automatic credit; the owner can credit by hand.
- Meals skipped after the cutoff stay charged but aren't delivered (the customer said no).

### D-072 Offline timestamps
- Every rider action carries the time it was tapped and a client id. The server keeps the device time, clamped between the day before the service date and the server's "now"; a clamped raw time is kept in `device_at`.
- The same client id sent twice counts once. If two actions hit one stop, the first one wins and the second is reported back as a conflict.
- The queue lives in the phone's storage, so it survives the app being closed. Logging out is blocked while actions are waiting.

### D-073 How runs are built
- At each slot lock, deliverable orders become one run per route, one stop per customer address.
- A kitchen starts with "Route 1" (its only rider is assigned automatically). Owners or staff can add routes and move stops between them.
- The first build of a route is fully optimised. After that, new addresses are slotted in at the cheapest place and the saved order is kept.
- Drag reorders and moves are written back to the saved route, so the next day's run keeps them.

### D-074 Who delivers
- Riders, and owners (many home cooks deliver themselves: owners get a "Deliver" tab).
- Staff can't be assigned as riders. An owner can change a staff member's role to rider in Team.

### D-075 Rider pay stats
- Shifts = finished runs; km = the run's planned km (straight-line × 1.3), not a GPS odometer; plus stops delivered/failed, proof rate and cash collected.

### D-076 Tiffins
- Each delivery records tiffins given and empties taken back (`tiffin_ledger`, append-only). A customer holding 2 or more with nothing returned for 2 days is flagged as overdue.

### D-077 Building without stopping
- Your instruction during M5: "continue till the all finish also complete automate about getting the new customers and food vendor in parallel as well". So I'm building M5 → M8 without pausing for review between milestones, and adding automated acquisition of both new customers and new vendors (lead intake and matching, vendor sign-up and onboarding).
- I still commit and push each milestone separately with its tests, and log every default here.

---

## Acquisition (M7)

### D-078 Matching ⏳ PENDING (weights)
- **Who can be offered:** kitchens that are active (which needs an FSSAI number, D-005) and taking platform leads (owner setting, **off** by default since D-119), with the lead inside the kitchen's own service radius (default 3 km), an active plan covering the requested meals and the exact diet, and a free place for every requested slot.
- **Free places** = capacity minus the busiest day's counted meals over the 7 days from the start date, minus trials waiting for payment (each holds a place).
- **Ranking:** 60% verified rating, 40% price fit (how close the plan price is to the budget), then distance. Ratings use a prior of 4.0 worth 3 reviews, so a single 5★ review doesn't top the list and new kitchens aren't buried.
- **Plan offered:** per kitchen, a plan with exactly the requested meals first (a lunch-only lead gets a lunch plan, not a cheaper lunch + dinner one), then the price closest to the budget.
- **Shortlist:** the top 3, from which the customer picks (spec: "2–3 kitchen profiles").
- **Your call:** are the 60/40 weights right? Should distance count more?

### D-079 Paid trial and funnel ⏳ PENDING
- Each kitchen sets its trial length (`trial_meals`, default 2, max 7). The trial is paid at the plan price, online or in cash, through the normal payment paths. The money goes to the kitchen; we hold nothing.
- The customer is created at the kitchen when they pick it (trial subscription). Meals start once the trial is paid (D-033).
- **Funnel stages come from real events:** first payment = trial (or straight to converted if it buys more than the trial), next payment = converted (plan), a payment 25+ days after conversion = month-2 renewal. The team can only set new/qualifying/waitlist/lost by hand.
- **Day-2 follow-up:** about 20 hours after the trial payment, the customer gets `trial_followup_v1` offering a month of the plan (plan days × 4 weeks) with a payment link.
- **Known overlap:** a 2-meal balance is "low balance" under the M3 rules, so the low-balance reminder can also go out. **Your call:** keep both, or suppress the low-balance reminder during a trial?

### D-080 Areas without geocoding
- 31 Bhubaneswar areas with approximate centres and common spellings ("csp" → Chandrasekharpur, "kiit" → KIIT Square) let a typed area be matched without a maps API key (D-068). The bot always asks for a shared location first, which is precise. Unknown areas are asked again.

### D-081 Consent for leads ⏳ PENDING
- **Website and vendor forms:** consent to be contacted is required; WhatsApp updates are a separate, optional tick.
- **Google Ads forms:** WhatsApp only if the form has a WhatsApp question answered yes; otherwise the team calls.
- **Justdial:** never opted in (they don't collect it); the team calls.
- **Customers can always opt out** by replying STOP (and back in with UPDATES).
- **People who message us on WhatsApp** are treated as opted in for follow-ups about their enquiry (the 24 h reminder, the trial offer). **Your call:** is this acceptable, or should the bot ask an explicit opt-in question?

### D-082 Platform-sourced customers
- Created only by the platform (website pick, WhatsApp pick, or the team placing a lead), with `source = platform` and `platform_sourced = true`, which nobody can clear (database trigger) and vendors can't set or change.
- A person who is already that kitchen's customer can't be claimed (`already_customer`), so commission can never be charged on a vendor's own customers.
- The vendor is told on WhatsApp (`new_platform_customer_v1`) and sees a "Platform" badge.

### D-083 Bringing in new vendors
- **Entry points:** the `/vendors` page, WhatsApp ("Hi VENDOR", or "I run a mess"), Instagram/Google campaign codes, and the team.
- **Applications** are linked automatically to the kitchen created with the same phone number (onboarding) and closed when it goes live.
- **Nudges:** on day 1, 3 and 7 the applicant gets `vendor_nudge_v1` naming their next step (sign up, profile, FSSAI, plans, menu, payout KYC, customers, rider).
- **Where to recruit:** the funnel page's demand gaps list areas where leads are waitlisted (no kitchen with space), the nearest live kitchen and open applications there. Applications show how much waiting demand is within 3 km.
- Going live still needs an FSSAI number and an admin (D-005).

### D-084 Public pages
- `/find`, `/kitchens`, `/k/<slug>` and `/vendors` need no login. Profiles show only active kitchens and never phone numbers.
- **Abuse guard:** at most 5 website enquiries per phone per day.
- **Ratings** count only when the reviewer has received meals from the kitchen (verified). Admins can hide a review.
- Refund and cancellation terms are shown before payment (consumer protection).

### D-085 Lead intake endpoints
- `lead-intake?source=google_ads`: Google's lead-form webhook, authenticated by the `google_key` field (`GOOGLE_ADS_LEAD_KEY`).
- `lead-intake?source=justdial|instagram|website|referral|other&key=…`: Justdial's push and a generic JSON format, authenticated by `LEAD_INTAKE_KEY`.
- Idempotent on (source, external id), matched immediately, and welcomed on WhatsApp only when opted in.

### D-086 Funnel log
- `lead_events` (append-only) records created, enquiry, qualified, matched/waitlist, chose_kitchen, trial_paid, trial_followup, reminded, converted, renewed, status changes and phone reveals. Bot answers are not events.

---

## Inventory (M6)

### D-087 Who does what in inventory ⏳ PENDING
- **Owner and staff:** items, recipes, supplier bills (quantities and bill amounts), wastage, stock-takes, the production plan, alerts.
- **Owner only:** paying suppliers and supplier dues, stock adjustments outside a stock-take, cost per meal and margins, stock value, cost per portion, the money value of stock-take differences and old/new prices in price-jump warnings (staff see the percentage).
- **Riders:** nothing.
- **Your call:** the spec says staff handle "inventory only, no money". I treated supplier bill amounts as kitchen costs staff may enter (they usually do the shopping), but kept dues, payments and margins from them. Should staff enter bill amounts at all?

### D-088 Units and recipes
- Each item has one stock unit (kg, g, l, ml or pc), and every quantity of it is stored in that unit. Forms accept any unit of the same kind and convert ("30 g" of dal stocked in kg → 0.03 kg).
- A dish lists which diets it serves; at the lock, portions per dish = counted meals of those diets for the slot's menu. Menu dishes are matched to recipes by name.
- Consumption is posted once per item per locked slot (unique key), so the idempotent lock stays idempotent. A recipe problem never blocks the lock (it is logged instead).

### D-089 Costing
- **Unit cost:** weighted average of the last 90 days of purchases, else the last price; stored on every stock move at the time it happens.
- **Cost per meal** = (recipe consumption + wastage + stock-take losses + gas + packaging) ÷ meals locked. Gas and packaging are flat per-meal amounts the owner sets (default ₹0).
- **Revenue** = meals locked × the price frozen at lock, so margin is per meal actually charged.

### D-090 Stock-take and alerts
- A variance needs a reason when it is more than 2% of the expected quantity (kitchen setting `variance_reason_pct`). Closing is refused until every such line has one.
- **Alerts:** low stock (at or below the item's minimum, once a day per item), a purchase price more than 15% above the recent average (kitchen setting `price_jump_pct`), and a stock-take variance over 10%. The owner gets `stock_alert_v1` on WhatsApp; the 10 pm summary lists low-stock items.

### D-091 The 10 pm summary
- It now includes today's collections (paid payments) and low-stock items. Both were placeholders since M2/M3; the template gained a sixth parameter (`owner_summary_v1`, not yet submitted to Meta).

---

## Admin and hardening (M8)

### D-092 Monitoring
- **Errors:** Sentry, through its plain HTTP envelope API from Edge Functions, the web app and the mobile app. There are no heavy SDKs or native modules, so it works in Expo Go and adds nothing to the bundle. Phone numbers are masked before sending. Nothing is sent unless a DSN is set.
- **Analytics:** PostHog on the web only, off unless `NEXT_PUBLIC_POSTHOG_KEY` is set. It records page views and funnel events (lead submitted, kitchen picked, vendor applied) without phone numbers or names. Turn it on only after the privacy policy mentions it.

### D-093 Backups and restore
- **Production:** Supabase's daily backups or PITR (a paid-plan feature: your call when going live), plus `pnpm db:backup` for a portable copy kept off the server.
- **Restore drill** (`pnpm db:restore-drill`): restore into a scratch database and compare every table's row count and the ledger totals. It passed locally (51 tables). Run it monthly.
- Vault keys are never in backups; keep them in a password manager.

### D-094 Play Store ⏳ PENDING (your accounts)
- Android first via EAS: `development`, `preview` and `production` profiles; production goes to the internal track as a draft.
- Needs your Expo account, a Google Play developer account and a service-account key (docs/RELEASE.md). No build has been made yet (expo.dev was unreachable from the sandbox).

---

## P5 and P6 (built 2026-10-30; P6 switched off)

Your instruction: "build P5 and P6", and for P6 "build both, switched off". Everything below is on by default in P5 only where it costs the kitchen nothing; anything that moves money or meals is off or zero until someone turns it on.

### D-095 Odisha food calendar ⏳ PENDING (verify dates)
- One platform table (`food_calendar`): Kartika month as a date range per year, and festivals (some marked veg-only). The platform team edits it in the admin console (`admin_upsert_calendar_entry`, `admin_delete_calendar_entry`).
- **Seeded 2026–2027 with approximate dates** (Purnimanta Odia calendar): Kartika 27 Oct – 24 Nov 2026 and 16 Oct – 14 Nov 2027 (day after Kumar Purnima to Kartika Purnima), plus Raja, Rath Yatra, Nuakhai, Durga Puja, Diwali, Prathamastami, the Manabasa Gurubar Thursdays, Pana Sankranti and others.
- **Your call:** please check the dates against this year's Odia panjika (or ask a pilot vendor) before vendors rely on them.

### D-096 Veg days and Kartika
- **Kitchen settings:** veg days of the week (Tue/Thu by default, but **off** until the kitchen turns them on) and Kartika veg mode (off).
- **Customer opt-ins** (off): "observes veg days" and "observes Kartika". The owner sets them, or the customer on their page.
- On such a day a **non-veg** order is counted, cooked and packed as **veg** (`meal_orders.veg_override`). Jain and veg orders never change, and the price stays the plan's price.
- A festival marked veg-only counts as a veg day for customers who observe veg days (in kitchens that have veg days on).
- It happens inside `private.refresh_orders()`, so a slot past its cutoff or already locked is never changed, and the lock is still the only path that posts meal entries. Counts show `veg_switched`; the packing list and stickers mark the switched tiffins.

### D-097 Parent pays, student eats
- **Balances stay per eater.** The payer is another customer of the same kitchen (`set_payer`). Nobody pays for themselves, and there are no chains: a payer has no payer, and someone who pays for others can't get one (a database trigger enforces this for every path).
- **Messages:** low-balance, dues, payment receipts and refund messages for the eater go to the payer, naming the eater and linking the payer's customer page (templates `*_payer_v1`). Menus, delivery codes and complaint replies still go to the eater.
- **Payer's page** lists each dependent's balance and lets them pay for that dependent (`portal_dependent_payment_link_record`; Razorpay's contact is the payer). The payment and its meals belong to the eater.
- Staff still never see phones or money.

### D-098 Dispatch photo and QR stickers
- Owner or staff record a photo of the packed meals per slot (or per run) in the private `dispatch` bucket. The **first** photo's time is the slot's "prepared" time; a retake keeps it.
- Every stop gets a random 10-character sticker code (50 bits), stable while the run is rebuilt. The sticker sheet (owner + staff) has route order, name, flat/landmark, meal count, diets (veg-day switch marked), notes and the code. No phone numbers, no money.
- **Scanning is optional.** `complete_stop` accepts `p_scan_token` (new last parameter; existing callers work unchanged) and refuses a mismatch with `wrong_tiffin`. The code is also in `rider_today()` so the app can check a scan offline before queueing.

### D-099 First complaint credited ⏳ PENDING
- A customer's **first** food or delivery complaint at a kitchen (late, quality, quantity, missing, hygiene, delivery) gets **1 free meal** at once, through the normal `credit` entry (valued ₹0, like credits given when resolving a complaint), once per complaint, then the balance status is re-checked and the customer is told (`complaint_credit_v1`).
- Earlier billing, privacy or "other" complaints don't use up the first credit. Kitchen setting `auto_credit_first_complaint`, **off** by default since D-119 (it was on).
- **Your call:** this is the kitchen's cost. Is "on by default" right, or should kitchens opt in?

### D-100 Complaint scores
- **Kitchen:** complaints in the last 30 days per 100 meals served (locked and not skipped or failed), median minutes to the first response (the first inbox reply or resolution), unanswered and escalated counts, by category.
- **Customer:** complaints in the last 90 days against their meals served.
- Owners see their own; the platform team sees every kitchen (`admin_complaint_scores`).

### D-101 Rain and heat alerts ⏳ PENDING
- Twice a day (06:00 and 16:00 IST) the `weather-alerts` function reads Open-Meteo's free hourly forecast (no key) for each kitchen location.
- **Windows:** lunch 11:00–14:00, dinner 19:00–22:00. **Heavy rain:** 7.5 mm or more in any hour of the window, or a thunderstorm/heavy-shower code with at least 60% probability. **Heat:** 40 °C, or feels-like 45 °C.
- At most one alert per kitchen, date and slot. The owner is told (on by default); customers with a meal in that slot get "delivery may be late" only if the kitchen opts in (off).
- `WEATHER_MODE=mock` is the default and needs no network. **Your call:** are these thresholds right for Bhubaneswar summers and monsoon?

### D-102 Churn alerts
- Nightly at 01:00 IST, per kitchen, customers with a live subscription are flagged with reasons: `balance_out` (0 meals or fewer and no recharge for 3 days), `skips` (3 or more skipped days in the last 7), `open_complaint`, `paused_long` (paused more than 7 days), `trial_not_converted` (platform customer whose trial is unpaid, or paid more than 3 days ago with no plan yet).
- Owner-only list (`at_risk_customers`); the 10 pm summary payload carries the count (the approved template text is unchanged).

### D-103 Referrals
- Every customer has an 8-character code for their kitchen, shown on their page.
- **Linking a new customer:** the owner (`apply_referral_code`, right after adding them), the customer on their page before their first payment, or a lead whose campaign is `ref-<CODE>` (the website `?ref=` link or "Hi TIFFIN ref-CODE" on WhatsApp) once they pick that same kitchen. Codes from another kitchen are ignored.
- **Reward:** after the referee's first paid recharge (cash counts), both get N free meals. N is the kitchen setting `referral_reward_meals`, **default 0 (off)** because it is the vendor's money. Once per referral.
- Since D-147 the customer page shares the kitchen's own join page (`/k/<slug>/join?ref=`), not `/find?ref=`; the `ref-<CODE>` lead path remains for WhatsApp.

### D-104 Prepared to delivered
- A run is "prepared" at its dispatch photo (its own, else the slot's), else when it started. Every 5 minutes, runs with stops still pending that long after alert the owner **once per run** (`late_delivery_v1`).
- Kitchen setting `late_alert_minutes`, default 90 (30–600).

### D-105 Platform commission ⏳ PENDING (legal/tax)
- A per-kitchen rate in basis points, set only by the platform team (default 0, at most 3000 = 30%).
- It applies only to **online payments by platform-sourced customers**. A vendor's own customers and cash payments never pay commission.
- Commission is rounded down. The Route transfer to the kitchen is the amount minus the commission, and the commission is recorded once per captured payment in an append-only ledger (`platform_commissions`).
- With rate 0 (today) nothing changes.
- **Gap:** a refund reverses the whole Route transfer but doesn't yet write a negative commission row.
- **Your call:** confirm the GST/invoicing treatment with your CA before setting any rate.

### D-106 Kitchen switching ⏳ PENDING
- Behind the platform flag `kitchen_switching`, **off**. Every entry point (customer page and admin) refuses with `feature_disabled` while it's off.
- **Who can switch:** only platform-sourced customers, so we never move a vendor's own customers.
- **Flow:** the customer sees kitchens with the same meals, diet and exact price per meal and requests one; the platform team approves or rejects.
- **On approval:** the old subscription ends at the first date with nothing frozen, through the normal cancel path, so unused meals are refunded by `private.create_refund` (we hold no money). The customer joins the new kitchen through the normal lead → customer path (platform-sourced, trial to pay the new kitchen directly). Both sides are told.
- An open lead for the old kitchen is closed as lost ("Switched kitchen"); closed funnel stages are left alone.

### D-107 Switch matching
- Same eligibility as `private.match_kitchens` (active, taking platform leads, inside the kitchen's radius, a free place), plus the exact same plan slots, diet and price. Ranked by verified rating, then distance.
- If the matching rules in D-078 change, change `private.switch_options()` too.

### D-108 Shared riders
- A rider can be a member of several kitchens (invite them in each). `rider_today()` and `my_run_ids()` already returned the caller's runs across kitchens: each run carries its kitchen's name. Tests now prove it: still only their own stops, phones masked, and each kitchen's rider-pay report counts only its own runs.

### D-109 Office plans
- **An office** has a name, delivery point, contact (phone encrypted) and a billing customer.
- **Payment:** members' payer is the billing customer (reuses D-097), so balances and counts stay per person.
- **Delivery:** route building puts all members' meals into **one stop per office** (meal count = sum, addressed to the office). A kitchen-fault failure credits each member their own meal.
- **Monthly statement** for the owner: meals charged per member, payments and balances.

### D-110 Health tags
- **Fixed list:** diabetic, low salt, low oil, low spice, no onion/garlic, soft food. Stored only with consent (a `health_data` consent record); an empty list withdraws consent and deletes the data. Erasing a customer deletes it too.
- **Who sees them:** owner and staff (packing list, stickers, count breakdown `by_health`), never riders.
- **Who records them:** the owner, or the customer on their page.

### D-111 Notebook-photo import
- The owner uploads a photo of the paper register to the private `imports` bucket (5 MB, owner-only). The `notebook-import` function asks Claude to transcribe it, using `ANTHROPIC_MODEL` (default `claude-opus-5-5`, the same as the chat fallback), with a JSON schema.
- **Guardrails** (`_shared/notebook.ts`): nothing invented, phones checked with the same rules as `@tiffin/core`, low-confidence rows flagged, meals left only as a suggestion. It returns a **preview only**; the owner confirms through `import_customers`, which re-validates.
- Without an API key it returns a fixture (mock mode).
- **Gap:** uploaded photos are not deleted automatically yet (retention to decide).

### D-112 Review fixes in P5
- Rider idempotency keys are now scoped to their stop: an op id already used on another stop is refused (`invalid_client_op`) instead of returning that stop's result.
- Inventory variance alerts show the IST date of the stock-take.
- `otp_sent` in `rider_today` was checked and is right: a queued, sending or sent "on the way" message means the customer got a code, and a cancelled one (not opted in) or failed one means they didn't. Seed runs read false because the seed cancels its own messages.


### D-113 Refunds reverse the platform commission
- A processed refund of an online payment that carried a commission writes one `platform_commission_reversals` row: commission × refund ÷ payment amount, rounded down, never more than what is left of that commission (`private.reverse_commission`, trigger on `refunds`). Append-only, owner/admin read.
- Razorpay refunds already use `reverse_all`, so the vendor's transferred share comes back and the platform pays back its own share; the ledger now matches.
- `admin_commission_report` and `commission_statement` return gross, `reversed_paise` and net commission (reversals counted in the period they happen).
- Refunds paid from the FIFO value without a linked online payment (`payment_id` null) reverse nothing: no commission was taken on cash.

### D-114 App-store reviewer login
- Apple and Google reviewers cannot receive an SMS, and a store build only reaches the production backend (the server switch exists only in test builds). During a review the production project gets **one** Supabase test phone number with a random code (never the seed `123456`) and an expiry that just covers the review; it owns a draft demo kitchen whose sample customers use numbers the business owns. It is removed after the review. This is the only exception to "no `test_otp` in production" (docs/SECURITY.md).
- Never `supabase config push` this repo's `config.toml` to a hosted project: it carries the local seed test numbers and dummy SMS settings.


### D-115 Phase 1 billing: monthly pay-later by default (owner, 2026-11-06)
- Default billing for customers is **monthly pay-later**: meals are delivered and charged to the customer's khata, the vendor collects at month end, and nothing is suspended or cancelled automatically. A kitchen can switch any customer (or its default) to **prepaid**, which keeps today's low-balance/suspend behaviour. Dues are valued from each meal's own `amount_paise`, not today's plan price. Supersedes the prepaid-only behaviour of D-002/D-048/D-056 for Phase 1.

### D-116 Skips after the lock: charged, vendor can waive (owner, 2026-11-06)
- Before a slot's real cutoff, vendor-entered skips are free. After the lock the meal is charged by default; the vendor can tick "don't charge", which posts one idempotent credit for that meal. The 19:00 previous-day phone-pause rule no longer applies to vendor-entered changes (D-031 updated).

### D-117 Manager and Accountant roles (owner, 2026-11-06)
- New roles: **manager** (customer changes, new customers, cash and payments, confirming rider cash, receives owner alerts) and **accountant** (reads money, no writes). Staff keep kitchen/stock work with no money or phones; riders can send change requests that an owner or manager approves. Updates SPEC roles and D-022.

### D-118 Customers may share a phone number (owner, 2026-11-06)
- Several customers in one kitchen may share a phone (siblings, family phone). Phone search returns all of them; messages to that number are sent per customer. The one-open-lead-per-phone rule for platform leads is unchanged.

## Vendor-first wave 1 (2026-11-06)

Implementation choices for the audit's work-order items 2, 7, 8, 11, 12 and 14–19 (docs/VENDOR_FIRST_AUDIT.md). Migrations `20261107000200`–`20261107000500`; tests `supabase/tests/14_vendor_first.test.sql`.

### D-119 Safe defaults for Phase 1
- `kitchens.accepts_platform_leads` and `kitchen_settings.auto_credit_first_complaint` now default to **false**, and existing rows were switched off too: nobody chose the old values (they were defaults), and neither the marketplace nor the customer complaint channel is live in Phase 1. A kitchen opts in under Settings.
- The local seed keeps kitchens A and C taking platform leads (they are the demo's live kitchens).
- `notifications_outbox.send_after` defaults to `private.now()` (it was `now()`): rows queued under a simulated clock now come due on that clock. No effect in production, where the two are equal.

### D-120 Vendor changes and "don't charge" (implements D-116)
- Every channel uses the slot's real cutoff. Before it, a skip or pause is free. After it (or once locked), the meal stays in the count and is charged at lock, as before.
- "Don't charge" (`p_waive_late` on `request_schedule_change`, vendor only) posts **one credit per meal**: `balance_entries` type `credit`, `ref_type = 'meal_order_waiver'`, `ref_id` = the meal order, meals = qty, amount = qty × the price it is charged (the frozen price, or the plan price if the lock has not run yet). It is idempotent on the meal order, sets `meal_orders.charge_waived`, and is followed by `sync_balance_status`. A late skip recorded as charged can be waived later the same way.
- Preview rows now say `charged` (the customer pays) and `credited` (a "don't charge" credit). `after_cutoff` and the change feed's "Late" badge only count skips and pauses (an address change or resume after the cutoff is never charged).

### D-121 Changes after the lock reach the rider
- A change that touches a locked meal rebuilds that slot's runs straight away (`private.resync_runs`); a routing error is recorded (D-123) and never undoes the change.
- Runs already **out**: delivered and failed stops never change. A pending stop follows late changes: a skipped meal leaves it, an emptied stop is removed, the meal count is updated, and a meal moved to a new address joins the run as a new stop at the end, with a delivery code and the customer's message (like a stop moved by hand).
- Stops added or changed on a run that already existed get `delivery_stops.changed_at`; `rider_today` returns `changed` and `changed_at` per stop. Seq changes alone (reorders) do not count.
- Stops are grouped per customer and address, so an office's billing customer who also orders to the office address no longer breaks run building for the slot (the audit's "ON CONFLICT double hit", reproduced against the old code).

### D-122 Undo, resume with an end date, reactivation
- **Undo** (`revoke_schedule_change`): a new change type `revoke` points at one skip or pause (`schedule_changes.revokes_change_id`, once per change). Its days come back where the slot is still open; frozen meals stay as they are (a late skip stays charged). Only skips and pauses can be undone; address changes, resumes and cancels cannot.
- **Reactivate** (`reactivate_subscription`): a cancelled subscription goes back to `active` from today (or a later date within 90 days), its end date cleared, logged as `reactivated`. Balance rules still apply right after: on an empty prepaid balance it may come back as `low_balance` or `suspended`, and the result says so. Billing modes (D-115) are a later item.

### D-123 Lock job and engine errors
- `run_due_locks` locks each slot in its own subtransaction. If a kitchen's slot fails, that kitchen's later slots wait for the next minute (so charges stay in order) and every other kitchen still locks.
- Catch-up: yesterday to tomorrow always (D-040), plus up to **7 days** back for slots that still have meals to freeze (after an outage). Slots older than 7 days are not locked automatically. Production sheets are not queued for past dates caught up this way.
- Failures go to `engine_errors` (one open row per kitchen, job, date and slot; repeats bump `attempts`). Jobs: `lock`, `build_runs`, `consume`, `nightly_status`, `nightly_balance`, `nightly_cancel`, `nightly_refresh`, `nightly_reminders`. A row closes itself when the same work later succeeds (a later lock, `plan_runs`, a re-sync, the next night); the owner or the platform team can dismiss one. Owner and staff read their kitchen's rows; admins read all.
- The nightly job runs each step, each kitchen's meal generation and each auto-cancel in its own subtransaction.
- Cancelling a subscription freezes and charges only **that subscription's** meals already past their cutoff (it used to lock the whole kitchen's slot). The slot itself is still locked by the lock job.
- `slot_summary` adds `overdue` (cutoff passed 5+ minutes ago, still not locked) and `engine_error`. Nothing is pushed to the owner yet (no channel without WhatsApp); the apps can show these.

### D-124 Addresses
- A permanent address change with a later start date no longer moves the subscription's own address at once: meals before the date stay on the old address. The nightly status sync makes it the subscription's address once it starts.
- A subscription created without an address takes the customer's default (or latest) address; a customer's first address fills their subscriptions that have none (and frozen meals not yet out). Meal generation falls back to the customer's default address when the subscription has none.
- `set_default_address(address, apply)`: "Make default" can also move every live subscription there from today (a permanent address change each, so meals and runs follow).

### D-125 Closures and weekly off per meal
- `kitchen_closures` (a date, and a meal or the whole day): no meals are generated, cooked or charged. Set and removed by the owner (`set_kitchen_closure`, `remove_kitchen_closure`, with a preview). A closure can only be set while the meal is still open (before its cutoff): it never undoes a charge. Removing one brings the meals back for meals still open. If a closed slot somehow still has unfrozen meals at lock, they are dropped, and the snapshot says `closed`.
- Weekly off for one meal: `kitchens.weekly_off_lunch` / `weekly_off_dinner` (ISO days), on top of the whole-day `weekly_off`.
- Customers are not told automatically (Phase 1 has no customer channel); the owner tells them.

## Login codes (wave 2, 2026-11-06)

### D-126 Login codes: WhatsApp through Twilio first, SMS after DLT (owner, 2026-11-06; resolves D-004)
Numbered D-126 at merge time (next free number after wave 1).
- **Owner (providers only):** "sms login we can go with twilio, whatsapp as well … also telnyx". Twilio sends WhatsApp codes now, because a WhatsApp authentication template needs no TRAI DLT. SMS (Twilio, or Telnyx) is the fallback once DLT is approved.

The rest of this entry is how I built that; the signup policy is a separate, open question (D-127).
- **Default path: Supabase's built-in Twilio provider.** No code runs in the login path.
  - The apps send `options.channel` `whatsapp` or `sms`, and the provider honours it exactly.
  - Twilio sends WhatsApp with the approved authentication template (dashboard "Twilio Content SID") and SMS from the same Messaging Service. Twilio is configured with the Account SID and the Auth Token (an API key secret does not work with the built-in provider).
  - Until DLT is approved the apps offer WhatsApp only.
- **Alternative: the Send SMS hook → `auth-send-sms`** (built, off by default). Use it for Telnyx SMS, for automatic fallback across providers within Supabase's 5 s hook budget, or for a server-side +91-only rule.
  - Supabase does not pass the requested channel to hooks. The function therefore follows `AUTH_SMS_ROUTES` (default `whatsapp,sms`; `whatsapp` alone until DLT), and a code asked for again within 10 minutes, while the previous one is still unused, starts at the next route.
  - Because the screen cannot know the channel, the apps run channel-neutral in hook mode (`LOGIN_DELIVERY=hook`: one "Get code" / "Send a new code", both channels named).
  - Mock mode runs only on a local stack (`_shared/platform.ts`), and the published local hook secret is refused elsewhere. Missing secrets answer like a bad signature and are reported once per instance; a replayed delivery (same `webhook-id`) is refused.
  - It never logs the code or a full number.
- **Apps:**
  - `NEXT_PUBLIC_LOGIN_CHANNELS` / `EXPO_PUBLIC_LOGIN_CHANNELS` (default `sms`) decide which channels are offered; `…_LOGIN_DELIVERY` (`channel` or `hook`) says who picks.
  - "Get code on WhatsApp" is the default, with "Send code by SMS instead" after a 30 s countdown (or at once if sending failed).
  - Both channels verify as type `sms`.
- **Hosted auth settings:** "Confirm phone" on. With it off, a phone + password signup is confirmed without a code and the SMS rate limit is skipped. The code-side guards come with the wave 2 database work: `claim_invites` accepts only a session signed in with a code (JWT `amr` `otp`), and `invite_member` never adds an existing account directly (always a pending invite, D-156). An account a stranger pre-registers with a password is still stopped only by this setting (GoTrue gives code-only accounts a random password too, so the database cannot tell them apart): a launch blocker.
  - Geo permissions are set to India only.
  - Test numbers are removed at launch, except D-114's.
- Setup steps for Twilio WhatsApp, Twilio SMS + DLT and Telnyx are in docs/LOGIN.md.

### D-127 Who may create a login (signup policy) ⏳ PENDING (before the first hosted login)
Today signups are open: any number that receives a code gets an account, so invited staff and riders can join at their first login.
- **Why it needs your call:** Supabase's "SMS sent per hour" limit is one bucket for the whole project. A script asking for codes for random +91 numbers can use it up; for the rest of the hour nobody (owners, staff, riders) can get a login code. Each request also costs a message and creates an empty account. A throttle in our hook cannot prevent this, because Supabase counts the code before calling the hook.
- **Options:**
  1. *Invited and approved numbers only* (the audit's Phase 1 recommendation, my proposal for the closed pilot): a `before_user_created` hook allowing a number only with a pending staff/rider invite, an approved vendor application or a platform allowlist entry. Not built; it needs a migration and pgTAP, and should reuse the approval data from the wave 4 vendor gate.
  2. *CAPTCHA on login* (Turnstile or hCaptcha through Supabase, a `captchaToken` from both login screens; the mobile app needs a WebView widget). Not built. Best once signups open to the public.
  3. *Open* (today): rate limits plus India-only rules, and watch the auth logs.
- Until you decide, the default stays open, with the hourly SMS limit set above the real login peak (docs/LOGIN.md, "Signup policy").

## Held-back apps track (2026-11-06)

Audit items 24 (rest) and 35 (docs/VENDOR_FIRST_AUDIT.md). Migration `20261116000100_rider_sync_rejects.sql`; tests
`supabase/tests/15_rider_sync_rejects.test.sql`, `tests/integration/{rider-reject,i18n-drafts,held-apps}.test.ts`.

### D-128 The server keeps a record of rider actions it refused
- When a queued rider action moves to "needs attention" on the phone (a business refusal, a wrong code, a stop someone else marked, or an unexpected error after 10 tries), the app also sends a short report to `report_sync_reject`. The phone keeps the action, its photo and cash exactly as before (wave 1); the report is a copy for the owner.
- Best effort and separate from the queue: reports wait under their own storage key (at most 50, none older than a week), are sent after every queue sync, and are kept only while the server cannot be reached or is busy. They never block, reorder or drop a queued action, and `rider-queue.ts` (the queue rules) is unchanged.
- Idempotent per rider and client op: the same report again changes nothing; a newer refusal of the same action (the rider tried again) updates the row, counts it (`reports`) and opens it again.
- Stored: kitchen, rider, run and stop when they still exist (links cleared, not the report, when runs are rebuilt), action, error code, cash, "had a photo", device time of the tap and of the refusal, and a summary the server rebuilds from a whitelist (proof type, reason, note, tiffin counts, GPS yes/no, offline, scanned, customer/route labels, date, meal). Never the photo or its path, the delivery code typed, or a phone number: runs of 6+ digits are removed from the note and labels.
- Who: the rider (or an owner delivering) reports for their own kitchen; riders read only their own rows; owners read and resolve their kitchen's (`sync_rejects`, `resolve_sync_reject` with an optional note); platform admins read and resolve all. Staff see nothing (cash is money). At most 500 open reports per rider and kitchen.
- A later successful sync of the same action (`complete_stop` / `fail_stop` recording that client op) closes the report by itself ("Synced later from the phone"). Start/finish actions have no client op on the server, so the owner closes those.
- The owner sees open reports on the web Delivery page and on the mobile Today screen, with the cash amount, and marks each one handled after talking to the rider.
- Review fixes (`20261116000200_rider_sync_rejects_fixes.sql`): only the kitchen must match. A report naming the run the rider acted on is accepted even when the owner has since moved the stop to another run (`move_stop`) or the run is gone; `run_id` stays the run the rider acted on (null when gone). A report that arrives after the same client op already synced (`delivery_stops.client_op_id`) is stored closed ("Synced later from the phone") and never reopens a report.
- Reports keep `customer_id` (from the stop at report time, kept when runs are rebuilt) so a customer's reports can be found for erasure: the erasure routine must blank `summary.note` and `summary.stop_label` on them and scrub their audit rows (to wire in when merged with the wave 3 erasure).
- Log-out (both apps) sends waiting reports first and is refused while any are left (none older than a week are kept), like queued actions.

### D-129 Mobile photos are shrunk before they are queued; sync on reconnect
- Proof photos: at most 1280 px on the long side, JPEG 0.7. Supplier bills and dispatch photos: 1600 px, 0.75 (same as the web app, so bill text stays readable). Done with `expo-image-manipulator` right after the camera, before the photo is saved for the queue, so queued items stay small. If shrinking fails, the original photo is used (never lost).
- Proof photos queued by an older version (full size) still upload: one over 2.5 MB is shrunk to a temporary copy at upload time; the queued original is kept until the upload succeeds.
- `@react-native-community/netinfo` triggers a queue sync the moment the phone goes from offline to online, on top of the existing triggers (app back in front, the 1-minute timer, backoff wake-ups).
- Both are native modules: they ship in the next APK/TestFlight build. `app.json` version goes to 1.1.0 so the runtime version changes and an over-the-air update from this code never reaches a 1.0.0 install without the modules.

### D-130 Odia and Hindi: draft rollout
- Mobile: a language picker on the Account screen (English, ଓଡ଼ିଆ, हिन्दी), saved on the phone only (`tiffin.language`; members have no language column, and none was added). Choosing a language redraws the tabs at once (they reopen on the first tab). Dates on Today, the slot cards and rider mode follow the language (`@tiffin/core` date helpers take an optional locale, English by default).
- `apps/mobile/src/i18n/or.ts` and `hi.ts` draft every key of `en.ts`, each headed "DRAFT — needs native speaker review (D-006)". They were written without a native speaker: English stays the default, and the pilot vendors only see a draft if they pick it. The audit's hard-coded literals (change types, "late, charged", diet labels, slot labels, rider diet counts) now go through keys.
- Web: a small helper (`apps/web/src/lib/i18n/`) with a `tiffin_lang` cookie and a picker in the sidebar. Only the sidebar nav and the Today page's own labels (title, date, headings, buttons) use it so far; the shared slot cards and change feed, and every other page, stay English until the drafts are reviewed. The root `<html lang>` stays `en` (reading the cookie there would make every public page dynamic); the vendor area sets `lang` on its own wrapper.
- New keys added to `en.ts` later fall back to English in Odia and Hindi until a translator adds them; `tests/integration/i18n-drafts.test.ts` warns about any key a draft is missing, fails on keys English no longer has, and checks that `{placeholders}` survive.
- Next: a native Odia reviewer for the rider, Today and phone desk strings first (about 150), then the rest; then Hindi.


## Vendor-first wave 4: onboarding and founder support (2026-11-06)

Implementation choices for the audit's Phase 1 steps 2, 4, 5 and 7 (docs/VENDOR_FIRST_AUDIT.md; work order 34 and parts of 21, 33, 35). Migrations `20261113000100`–`20261113000600`; tests `supabase/tests/15_onboarding.test.sql`, `tests/integration/onboarding.test.ts`.

### D-131 New kitchens need approval
- `create_kitchen` works only for a signed-in user whose **confirmed** phone has a vendor application the platform team approved (`vendor_applications.approved_at`), or a number the team added (`vendor_allowed_phones`), or when the platform setting `open_vendor_signup` is on (default **off**). Owners of an existing kitchen and platform admins are always allowed (they were approved before). Otherwise `not_approved`.
- Approval is a flag next to the existing statuses (new / contacted / onboarding / live / rejected keep working): a rejected application cannot be approved without changing its status first.
- "Set up your kitchen" (web and mobile) first claims waiting invites and asks `onboarding_status`: invited staff and riders go to their kitchen; if the check fails or an invite is still waiting (slow network) they get **Try again**, never the form; unapproved numbers see "Ask the Tiffin team to approve your number" with the support link.
- The local seed allows the spare test numbers +919000000100 … 199 except 155–159 (used to test the refusal).
- No WhatsApp message is sent on approval (Phase 1: the founder calls the vendor).

### D-132 Kitchen names in any script
- A name with no Latin letters or digits (Odia, Hindi…) gets the web address `kitchen-<6 random hex>`; a taken address gets a 4-character suffix. Name, FSSAI, location and explicit-address problems return short codes (`invalid_name`, `invalid_fssai`, `invalid_location`, `invalid_slug`), never a constraint error.

### D-133 Admin actions log
- `admin_actions` (append-only) records every founder support action: admin, kitchen, action, target, reason, before/after (phones only as last 4 digits). Admins read all; a kitchen's **owner** can read the actions on their kitchen (transparency: "who changed my phone?"). Staff and riders cannot.
- Actions that change someone's access need a reason (`reason_required`): phone change, ownership transfer, adding/removing admins, allowing a number (its note), resolving a close request. Approving an application and revealing a phone take an optional note.
- Reveals are logged twice: `audit_log` (ACCESS, as for every reveal) and `admin_actions`.

### D-134 Phone change, ownership transfer, platform admins
- **Phone change** (lost or changed SIM) runs in the Edge Function `admin-change-phone`: it checks the admin and the number as the caller (`admin_phone_change_check`), changes `auth.users.phone` (confirmed) with the Auth admin API, then `admin_phone_change_done` re-reads `auth.users` (nothing is logged unless the phone really changed), deletes the user's sessions (refresh tokens; an access token lives at most an hour) and logs one action per kitchen the person belongs to. A number already used by another account is refused (`phone_in_use`).
- **Ownership transfer** moves the owner role to an existing member of the kitchen (invite them first); the old owner becomes staff (default) or leaves; a removed owner stops being a default rider. Exactly one owner remains.
- **Platform admins** are added by phone (the person must have logged in once: `no_account`) and removed with a reason; the last admin can never be removed (`last_admin`). Keep at least two.

### D-135 Plan prices with a start date
- `plan_prices` holds dated prices; a meal is charged the price in force on its **service date** (the lock reads it directly, `private.charge_orders`). `set_plan_price(plan, price, from)`: today or empty changes the price now; a later date (up to a year) schedules it; `cancel_plan_price` drops a change that has not started. A direct edit of `plans.price_per_meal_paise` still works and is recorded as a change from today.
- `plans.price_per_meal_paise` stays "today's price" for every screen; the daily job `tiffin-plan-prices` (00:05 IST) moves it when a scheduled price starts. Charging never waits for that job.
- The first dated change stores the old price as a baseline (`effective_from = -infinity`), so a meal locked late (catch-up after an outage) still gets the price of its own date.
- "Don't charge" credits for meals not frozen yet use the same dated price.
- In this base the dues list still values meals owed at today's plan price (as before); rupee dues from each meal's own amount are wave 2 (D-115). Scheduling a price changes no dues until the date.

### D-136 Phoned-in complaints
- `log_complaint(customer, category, note, subscription?)`, owner only, channel `vendor`. It starts as **responded** (the kitchen heard it), so the 2-hour escalation to the platform team never picks it up; the owner resolves it with `resolve_complaint` as usual. The first-complaint credit follows the kitchen setting (off by default, D-119).
- Shown on the web customer page (new Complaints card with "Log complaint" and Resolve) and in the inbox for customers with a conversation. Not yet on mobile.

### D-137 Export my kitchen and close requests
- `export_kitchen(kitchen, part, offset, limit)`, owner only, pages of up to 5,000 rows: customers (full phone numbers, default address), subscriptions, payments, balance entries, meal orders of the last 12 months. The web page **Settings → Your data** builds one ZIP of CSV files in the browser (rupee columns, UTF-8 with BOM, spreadsheet formulas defused). Every customers page read is logged (`audit_log` ACCESS, reason `kitchen_export`).
- "Request to close my kitchen" files one open `kitchen_close_requests` row per kitchen; the owner can withdraw it. The platform team handles it by hand (export, suspend, erase what the law allows) and records `closed` or `declined` with a note. Nothing is deleted automatically.

### D-138 Support contact
- `NEXT_PUBLIC_SUPPORT_WHATSAPP` / `EXPO_PUBLIC_SUPPORT_WHATSAPP` (digits with country code): "Help: WhatsApp the Tiffin team" in the web sidebar, onboarding and Your data, and on the mobile Account and onboarding screens. Without it, the web shows `NEXT_PUBLIC_GRIEVANCE_CONTACT` instead and the mobile onboarding screens say where to find the number (D-145); the mobile Account screen hides it.

## Wave 4 review fixes (2026-11-06)

Migration `20261113000700_onboarding_review_fixes.sql`; tests in `15_onboarding.test.sql`, `07_acquisition.test.sql`, `tests/integration/onboarding.test.ts`, `lead-bot.test.ts`.

### D-139 A proven phone
- `phone_confirmed_at` alone is not proof: with phone confirmations off, GoTrue stamps a phone + password sign-up confirmed without any code (verified locally: such an account on an allowed number created a kitchen). A phone counts for the approval gate (approved / allowed numbers) only when **this session was signed in with a one-time code** (JWT `amr` method `otp`, the same rule as wave 2's `claim_invites`). Helper `private.session_phone()`; `onboarding_status` uses it for `phone_confirmed` and `pending_invites` and reports `login_with_code` (log out and log in with a code).
- A password set by whoever registered the number first would keep working after the real vendor logs in with a code. It cannot be detected in SQL (GoTrue gives OTP-created accounts a random password too), so the moment the account gains trust it is **secured** (`private.secure_account`): the password is replaced by a random one and every other session ends. This happens when `create_kitchen` succeeds on an approved or allowed number (the vendor's current session stays) and in `admin_add_platform_admin` (all sessions end; the new admin logs in again with a code, which also requires a confirmed phone, else `no_account`).
- Local `supabase/config.toml` now has `[auth.sms] enable_confirmations = true` (a password sign-up must prove the number with a code before it gets a session); hosted projects must keep "Confirm phone" on (Authentication > Providers > Phone).

### D-140 Owners may add a kitchen only while in good standing
- The `owner` basis counts only owners of a kitchen that is not `suspended` and has no `closed` close request. A suspended vendor cannot start a fresh kitchen to get round the suspension; the platform team approves them again if needed.

### D-141 Phone change uses a pending record
- `admin_phone_change_check` records a pending change in `private.phone_changes` (old last 4 digits read on the server, new number's hash, reason, admin, 1-hour expiry) and returns `change_id`. `admin_phone_change_done(change_id)` finishes only that change, only if the login really has the new number, with the stored reason and digits; calling it again only retries the sign-out. If the Auth half went through but the last step was lost, the same request later resumes the open change (`already_changed`) instead of failing with `same_phone`.
- `admin_sign_out_user(user, reason)` signs a person out everywhere on its own (lost phone, or a phone change whose sign-out failed); "Sign out everywhere" on the admin kitchen page. The phone-change screen warns when `signed_out` is false.

### D-142 Owner-only areas check the exact owner role
- `export_kitchen`, `request_kitchen_close`, `withdraw_kitchen_close` and the `admin_actions` / `kitchen_close_requests` read policies use `private.require_owner` / `private.owner_kitchen_ids()` (role exactly `owner`). Wave 2 makes `'{owner}'` also mean managers; these areas (full customer phones, closing the kitchen, the platform team's log) stay owner-only. Managers keep `log_complaint` and plan prices; the accountant never gets `export_kitchen`.

### D-143 Vendor messages wait for approval
- The WhatsApp vendor bot's last reply and the welcome template (`vendor_welcome_v2`) say the team will call and approve the number first. The day 1/3/7 nudge to "log in and create your kitchen" goes only to applicants who are approved (counted from approval) or when vendor signup is open.
- The migration approves applications already in `onboarding` or `live` (`approved_at` = their last update, `approved_by` empty); `new` and `contacted` ones wait for the founder.

### D-144 Dues after a price change
- On this base `private.dues` values every owed meal at today's plan price, so dues for meals eaten before a price change move when the new price starts. Wave 2's ledger-valued `private.dues` fixes it and is a merge prerequisite; `15_onboarding` holds the check as a pgTAP `todo` that passes once wave 2 is merged. **Resolved by the wave 2 merge (D-156):** dues come from each meal's own amount (monthly: the rupee ledger; prepaid: owed meals at their own price), and the `15_onboarding` check is a plain test (no `todo`), with a prepaid case in `17_merge_wave2`.
- `set_plan_price` returns `charged_slots`: the plan's slots on the start date already counted at the old price; the Plans editor says so.

### D-145 The vendor signup switch is logged
- `open_vendor_signup` changes only through `admin_set_vendor_signup(open, reason)` (reason required, `admin_actions` `vendor_signup_opened` / `vendor_signup_closed`); `admin_set_platform_flag` refuses that key (`use_vendor_signup`).
- `onboarding_status.apply_open` is the `growth` switch when a branch adds it (open when the key does not exist): "Apply here" shows only when the form is on; otherwise the screen asks the vendor to message the team.

## Phase 2 hardening (2026-11-06)

Implementation choices for docs/VENDOR_FIRST_AUDIT.md Phase 2 steps 1–6 that do not depend on the running waves. Migrations `20261114000100`–`20261114000600`; tests `supabase/tests/15_phase2_hardening.test.sql`, `tests/integration/phase2-shared.test.ts`, `tests/integration/template-pack.test.ts`.

### D-146 Delivery codes: a lockout that sticks, no offline delivery on a wrong code, nothing left readable
- A wrong code is **answered, not raised**: `complete_stop` returns `status 'pending'`, `otp_ok false`, `otp_attempts_left` and `locked`, so the attempt counter is saved (a raised error rolled it back, so the lockout never stuck). After 5 wrong codes any OTP proof for the stop is refused with `otp_locked`, even the right code; the rider delivers with a photo or "Delivered".
- **Offline** submits get the same answer: a wrong code never records `delivered`, no cash is booked, and the attempt counts. The rider queue already parks a `pending / otp_ok false` answer in "needs attention" (`otp_wrong`) with its photo and cash amount (`judgeResult`), so no app change was needed.
- **Where codes could be read:**
  - `audit_log`: `otp` joins `private.audit_redacted_columns()` (column-level; `private.audit_row` itself is unchanged). Existing rows were rewritten to `"[erased]"`. Chosen over moving the code to a separate table, which would have meant redefining every function that issues codes.
  - `notifications_outbox.payload.otp` is removed as soon as the row is not `pending`/`sending` (sent, failed, cancelled, expired; also a row stored cancelled at insert). Pending rows keep it: the code is needed to send.
  - The conversation log copy of a sent `on_the_way` message has the code replaced by `••••`.

### D-147 Referral links stay with the kitchen
- The customer page shares `<web>/k/<slug>/join?ref=<CODE>`. That page shows **only** that kitchen (`referral_invite`); a code from another kitchen is named as such (`other_kitchen`), and a kitchen that is not listed (draft) is visible only through one of its own codes.
- `referral_join`: the friend becomes that kitchen's **own** customer (`source 'web'`, **not** platform-sourced, so no commission) with a `trial` subscription from tomorrow at the earliest (meals start once the trial is paid, D-033), the referral is recorded (`source 'link'`) and the owners get `referral_customer_v1`. The answer is identical whether or not the number was already a customer and carries no customer-page link, so the page cannot be used to test who a kitchen serves. At most **5 attempts per code and 30 per kitchen in 24 hours** (D-155). WhatsApp opt-in is not recorded from this page (D-155).
- Codes typed anywhere (owner, customer page, join page) from another kitchen fail with `referral_other_kitchen` instead of the generic `invalid_referral_code`.
- The customer page omits the referral card while `referral_reward_meals` is 0 (the default).
- Both public functions sit behind the platform flag `customer_portal` (off), because the link only exists on the customer page. Turnstile and IP limits on public forms are wave 3's; the join form should get the same check (open issue).

### D-148 AI chat fallback: caps, model and failures ⏳ model choice still yours (D-058)
- **Caps:** `AI_CONVERSATION_DAILY_CAP` (default **5** model calls per conversation per IST day) and `AI_DAILY_CAP` (default **300** for the platform), counted in `ai_usage` by `wa_ai_take` (service role, atomic). Over a cap, or if the budget cannot be checked, the free rule-based answers (cutoff, FSSAI, price) are used and everything else goes to the kitchen.
- **Model:** `ANTHROPIC_CHAT_MODEL`, else `ANTHROPIC_MODEL`, else `claude-opus-5-5`. The default is unchanged because D-058 leaves the cost/quality choice to you; `claude-haiku-5-5` is the cheap candidate for this job and needs only the secret. The refusal fallback (`fallbacks: "default"`) is sent only to models that support it (not Haiku).
- **Failures:** if the SDK cannot be loaded the call is skipped for 10 minutes (one error report) and the chat is handed off; a call slower than `AI_TIMEOUT_MS` (default 8 s) is abandoned and handed off.

### D-149 A payment link Razorpay never created is cancelled
- Every path (owner, customer page, payer for a dependent, WhatsApp bot) now cancels our `created` row when the Razorpay call fails: `cancel_payment_link_record` (service role) sets it to `failed` with the reason in `note`. Only a `created` Razorpay row **without** a link is touched.
- If Razorpay **did** create the link and only attaching it to our row failed, see D-155: attaching is retried, then the link is cancelled at Razorpay before our row is marked failed; if that cancel fails too, our row stays `created`.

### D-150 Lead-intake keys travel in headers
- `LEAD_INTAKE_KEY` is accepted only in `X-Lead-Key` or as the password of HTTP Basic auth (for inbound-email services that cannot set headers: `https://leads:<KEY>@…`). A `?key=` in the URL is refused with `key_in_url` (URLs end up in access logs).
- The one exception is Justdial's push API, which can only call a URL: `?source=justdial&key=` must match a **separate** key, `JUSTDIAL_LEAD_KEY`, so a leaked log line can post Justdial leads and nothing else. Justdial can also use the header.
- Outside a local stack, keys equal to the `.env.example` values (`local-dev-*`) or shorter than 24 characters are refused (`intake_not_configured`, 503). This also covers `GOOGLE_ADS_LEAD_KEY`.
- `lead-email` was already on the `--no-verify-jwt` deploy list (wave 1).

### D-151 Google Ads conversions in mock mode are not "sent"
- In mock mode a conversion becomes `status 'mock'` (no `sent_at`, attempts reset). In live mode the `ads-conversions` function also claims `mock` rows, so they are uploaded on its first live run; `admin_requeue_mock_conversions()` (and the button on Admin → Leads → Conversions) puts them back to `pending` at once.

### D-152 The platform team acts on escalated complaints
- Admin → Complaints: the queue (escalated, all open, resolved in 30 days) with kitchen and customer context and masked phones; a detail page with the customer's plans, balance, complaint history, the last 20 messages and the team log.
- Actions: reveal the customer's or the owner's number (logged in `audit_log` and the complaint's team log), take it or hand it to another team member, add a note, resolve with a note (the customer sees it on their page like a kitchen's resolution). The team never credits meals: that is the kitchen's money (`resolve_complaint` stays owner-only).
- `complaint_admin_events` is the team's log: no updates except the erasure scrub (D-155); rows go with their complaint.

### D-153 WhatsApp boxes start unticked
- "Send me updates on WhatsApp" on `/find`, "Send me setup help on WhatsApp" on `/vendors` and the new join page start unticked: opting in must be a choice (DPDP, Meta opt-in rules). D-081 (lead consent rules) stays open for the bot.

### D-154 WhatsApp template pack
- `docs/whatsapp-templates.csv` is generated from `templates.ts` plus sample payloads (`_shared/template-pack.ts`): one row per template and language, category (utility / marketing / authentication), audience, body, variable count, a sample for each variable, quick replies and a `checks` column (Meta guideline warnings such as a body that starts or ends with a variable). A test keeps the CSV and `docs/WHATSAPP_TEMPLATES.md` in step with the code.
- The login code template (`tiffin_login_code`, authentication, the name docs/LOGIN.md uses) is listed too; it is sent by `auth-send-sms` through Twilio, not the outbox.
- New templates: `referral_customer_v1` (owner, D-147), `referral_existing_v1` (owner, D-155).

### D-155 Phase 2 review fixes
Migration `20261114000700_phase2_review_fixes.sql`; tests in `15_phase2_hardening.test.sql`, `phase2-shared.test.ts`, `lead-channels.test.ts`, `template-pack.test.ts`.
- **Resent wrong codes count once.** `delivery_stops.otp_last_op` keeps the `p_client_op` of the last wrong code; the same op sent again (its answer was lost) gets the same `pending` answer without another attempt. A new op is a new attempt.
- **Join page limits are not an oracle.** Every accepted attempt (valid code and plan) is stored in `referral_join_attempts` (kitchen, referrer, time; no phone or name; admins read it, nobody writes it directly; rows older than 2 days are deleted on the next attempt) **before** the number is looked at. 5 per code and 30 per kitchen in 24 h; over the limit every number gets `too_many_requests`.
- **A number the kitchen already has** gets the same "thank you" answer and nothing is changed, but the owners get `referral_existing_v1` (name typed, referrer, plan, start date, and which customer has that number), at most once a day per customer, so a lapsed customer or a family member on a shared number is called back.
- **No WhatsApp opt-in from the join page.** The page cannot prove who holds the phone (a stranger could type any number), so `referral_join` never sets `whatsapp_opt_in` or writes a `whatsapp` consent. A ticked box is passed to the owner (`whatsapp_requested` in the message payload, a line in the customer's notes) and the thank-you screen offers a WhatsApp link to send UPDATES to the platform number from that phone (the bot's existing opt-in). The `service_contact` consent (the kitchen calls once) is still recorded. Turnstile and IP rate limits for this form come with wave 3's public-forms function at merge (open issue).
- **Google Ads before go-live.** In mock mode every claimed row is stored `mock`, also when its stage has no conversion action id yet (before, those became `skipped`, which nothing re-sent). Only live mode skips a stage without an action id. Existing `skipped` rows and rows the old mock stored as `sent` (`last_error 'mock'`) became `mock`. `admin_requeue_mock_conversions()` also requeues `skipped` rows (use it after adding a missing action id).
- **A link Razorpay created is not abandoned.** Attaching it to our row is tried 3 times (250 ms, 500 ms apart). If it still fails the link is cancelled at Razorpay (`cancelPaymentLink`, `POST /payment_links/{id}/cancel`; nothing in mock mode) and only then is our row marked failed (`attach_failed_<code>` in the note). If Razorpay refuses the cancel, our row stays `created` (a payment on that link is still credited by the webhook) and the error is reported.
- **Erasure reaches the team's complaint notes.** Setting `customers.deleted_at` (erasure) blanks `complaint_admin_events.note` on that customer's complaints. The log's update guard allows only that (note to null, every other column unchanged, `tiffin.audit_scrub` on), so a later erasure path can use it too.
- **Template categories.** `trial_followup_v1` (asks for a purchase) and `lead_reminder_v1` (re-engagement) are listed as **marketing** in `templates.ts` and the pack. Neither has been submitted, so they stay `_v1`. The outbox has no separate marketing-consent rule (same as `kitchen_update_v1` and `festival_special_v1`): WhatsApp opt-in covers both (open issue for D-081).
- **Login template name:** `tiffin_login_code`, as in docs/LOGIN.md.

## Vendor-first wave 2 (2026-11-06)

### D-156 Vendor-first wave 2: defaults chosen while building D-115..D-118 (numbered D-119 on branch `wave2/db`, D-136 on `wave2/integrated`)
Numbered D-156 when merged into `m9-p5-p6` (D-119..D-125 wave 1, D-126/D-127 login, D-128..D-130 held-back apps, D-131..D-145 wave 4, D-146..D-155 Phase 2 hardening).
Decisions taken in code; each can be changed. Migrations `20261108000100`–`20261108000800`.

**Roles (D-117)**
- **Manager = the owner's deputy.** Every `'{owner}'` check also accepts a manager (`private.expand_roles`), except the owner-only areas, which use `p_exact => true` (`private.require_role(k, '{owner}', true)`, `private.kitchen_ids('{owner}', true)`): inbox (D-060: conversations, messages, reply, close, mark read), broadcasts, settings (kitchen and kitchen settings updates, listing photos), members and invites (invite, revoke, change role, remove), the payout account, the commission statement and commission tables, and the audit log. So a manager also sees full phone numbers (and can reveal one, logged), handles refunds, edits plans and prices, pays suppliers and sees costs (the owner is away most days; someone must pay the vegetable seller), and can erase a customer (DPDP request). **New `'{owner}'` checks include managers by default**; mark owner-only ones with `true`.
- **Accountant = reads money, writes nothing.** Customers (names; **phones masked**, like staff, no reveal and no full-number search), plans, subscriptions, the ledger, payments, refunds, receipts photos, dues, statements, bills, CSV exports, the register, the money report, refund preview, office statements, supplier dues / payments / purchases / items and the cost report. Not: addresses, kitchen orders, inbox, audit log, commission, any write.
- **Owner alerts go to managers too:** `notify_owners`, stock alerts and the 22:00 summary; the production sheet (`private.lock_slot`) and the new-platform-customer alert (`private.convert_lead`) are copied to every manager at insert (`private.copy_owner_alert_to_managers`, an outbox trigger that never raises), so neither function had to be redefined.
- **Invites:** owners can invite managers and accountants. `invite_member` always creates a pending invite, even when an account already exists for the number (it used to add that account directly). `claim_invites` now also requires that the session was signed in with a one-time code (JWT `amr` method `otp`); `phone_confirmed_at` alone is set by a phone + password sign-up when confirmations are off.
- **Rider requests:** a rider records skip / pause / resume / cancel / address (address: the new address in the note) on one of their own stops (`rider_request_change`, today's or yesterday's run, idempotent on `p_client_op`). Nothing changes until an owner or manager approves (`approve_change_request`, preview with `p_dry_run`), which runs `private.apply_change` with channel `rider`: lateness is judged at approval time by the slot cutoff. The subscription is the customer's only live one, else the one on the stop, else the approver picks. No WhatsApp alert for a new request (it would need a Meta-approved template); the owner sees pending requests in `change_requests_list`.

**Billing (D-115)**
- `kitchen_settings.default_billing_mode` defaults to `monthly`; new customers take it unless the vendor picks one. Platform-sourced customers (Phase 2 trial flow) default to `prepaid`. Customers that existed before the migration stay `prepaid`.
- **Monthly ledger:** the rupee balance is Σ `amount_paise`. Meals are charged at their own price (frozen at the lock). Monthly payments carry **0 meals** (also rider cash and a confirmed payment, even if meals are typed). A free-meal credit for a monthly customer is worth that meal's price (the meal it refers to, else the price per meal). Adjustments are in rupees (`add_balance_entry(..., p_amount_paise)`: minus = owed, plus = advance).
- **Dues:** monthly = −rupee balance; prepaid = −meal balance, valued at the newest owed meals' own prices. Dues reminders on day 1, 3 and 7 are for prepaid customers only (monthly customers settle at month end with a statement). Churn "balance out" is prepaid-only.
- **Price per meal** (only to turn rupees into meals): the meal-weighted average of the customer's live plans (lunch ₹60 + dinner ₹40 → ₹50), else their latest plan.
- **Switching mode** (`set_billing_mode`, owner or manager): monthly → prepaid turns the advance into whole meals at the price per meal (an amount under one meal stays only in rupees) and keeps its rupee value for FIFO refunds; prepaid → monthly values unused meals at what was paid (free meals at the price per meal) or the owed meals at their own prices. Dues switched to prepaid keep their rupee value on the conversion row, so switching back gives exactly the same dues.
- **Refunds:** prepaid unchanged (FIFO meals). Monthly refunds part or all of the advance in rupees (`refund_unused_meals(..., p_amount_paise)`). The automatic refund on cancellation stays prepaid-only and has no setting: `private.unused_value` is 0 for monthly customers, so `private.refund_on_cancel` (not redefined) never refunds them.
- **Statement month:** a meal belongs to the month of its service date (a 1st-of-month lunch is locked the evening before); every other ledger row to its IST date.
- **Import:** optional `billing` (monthly / prepaid; pay later, postpaid, khata, advance) and `dues` (rupees, monthly only; negative = advance). A meals `balance` on a monthly row becomes a rupee advance at the plan price.

**Payments (item 22)**
- `p_client_op` is unique per kitchen; a retry returns the first payment, a key reused for another customer is refused (`invalid_client_op`). Same for purchases (per kitchen) and waste (per item).
- Backdating: not in the future (10 minutes of clock skew allowed), at most 400 days back.
- Void: only a `paid` cash / UPI / bank payment; online payments are refunded instead. One reversal row (`adjust`, `ref_type = payment_void`); the payment keeps `void_reason`, `voided_by`, `voided_at` (the audit row carries them). A void does not undo a referral reward or a lead-funnel stage that the payment triggered. A prepaid customer's payment from before a billing-mode switch cannot be voided (`billing_mode_changed`): the switch already turned it into a meal lot, so the owner posts an adjustment. Bills and statements show payments net of voids.

**Shared phones (D-118)**
- The same phone **and** the same name (case and spaces ignored) is the same person (`already_exists`, `duplicate_in_file`). A different name on a used phone needs the vendor's confirmation (`create_customer(..., p_allow_shared_phone)`, `update_customer` key `allow_shared_phone`), else `phone_in_use`. Import accepts it when the names differ.
- WhatsApp keeps one conversation per kitchen and phone, linked to the **oldest** customer on that phone (deterministic); a sibling's customer page shares it but shows the sibling's own data; messages to any of them use that phone's 24-hour window. Choosing which sibling a WhatsApp chat is about is a Phase 2 item.
- `convert_lead` is unchanged: a phone already in the chosen kitchen is `already_customer`, so the platform never claims a vendor's own customer.

**Outbox and phase flags (item 13)**
- Platform flags, all off: `customer_whatsapp`, `customer_portal`, `online_payments`, `marketplace`, `growth`, `extras`. Only `customer_whatsapp` (the outbox gate) and the crons check them so far; screens and RPCs follow in item 27.
- While `customer_whatsapp` is off, messages to customers, leads and vendor applicants are stored as `cancelled` / `customer_messages_off`, rows queued earlier are cancelled when the worker runs, and the WhatsApp webhook stores inbound messages for the owner's inbox but sends no bot or AI reply (`wa_receive` returns `customer_messages`). Member alerts are not affected.
- Every outbox row expires 48 hours after it is due (or queued, if later); the worker cancels expired rows (`expired`) instead of sending them.
- Crons: `tiffin-growth` and `tiffin-ad-conversions` need `growth`; `tiffin-tomorrow-nudge` needs `customer_whatsapp`; `tiffin-escalate-complaints` needs `customer_whatsapp` or `customer_portal`; the weather job still alerts owners, and tells customers only with `customer_whatsapp`.

**Mobile app (branch `wave2/mobile`)**
- Accountants get no Today tab: their home tab is Money (this month's collections, rider cash waiting, who owes). They see customers without meals, addresses, notes or food/health details, and every money screen read-only. Managers get the owner's tabs except Inbox, plus Deliver.
- Rider change requests go through the rider offline queue (`act()`, kind `request`): saved on the phone at once, sent when there is internet, never counted twice (the queue's client id is `p_client_op`); refusals go to "needs attention". Riders may request skip, pause, resume, cancel or a new address (`invalid_type` otherwise).
- An address request is approved on the phone by picking one of the customer's saved addresses or saving the rider's words as a new (non-default) address first.
- A payment backdated to an earlier day is stored at noon IST of that day (same as the web). Today's payments use the server time.
- The bill sent on WhatsApp from the phone is a text summary of the month (meals, charged, paid, due) from `customer_statement`; the printable statement stays on the web.
- Opening balances on Add customer go through `add_balance_entry` (`adjust`, reason "Opening balance"): rupees owed or paid in advance for monthly customers, meals for prepaid.

**Review fixes (migration `20261108000900`, after merging wave 1, login and screens)**
- **Owed meals** are valued newest first at their own price: meals at their frozen price, adjustments that removed meals at their own amount (or the price per meal when they carry none), and any meals owed beyond those at the price per meal (`private.recent_meals_value`, used by dues, statements and the mode switch).
- **Nightly** is wave 1's error-isolated job (D-123) with the D-115 rule: only prepaid subscriptions are auto-cancelled. `private.dues` runs in one pass (window functions).
- **Import:** a monthly row with opening meals but no plan is refused (`balance_needs_plan`; put the amount in `dues` instead).
- **Accountants** get no addresses from `search_customers` or `register_sheet` (they run as definer, so the addresses RLS did not apply).
- **Conversations** follow phone changes and erasures (`private.relink_conversations`): re-linked to the oldest customer still on that phone, else unlinked; `wa_receive` repairs a stale link.
- **Managers** do not read inbox replies, broadcasts or inbox alerts in `notifications_outbox` (D-060).
- **Rider requests:** the approver (owner or manager), not the rider, is the actor of the applied change and of any "don't charge" credit.
- Redefined here: `private.recent_meals_value`, `private.convert_billing`, `public.void_payment`, `private.nightly` (from wave 1), `private.dues`, `public.customer_statement`, `public.monthly_bills`, `public.import_customers`, `public.invite_member`, `public.wa_claim_outbox`, `public.wa_receive`, `public.search_customers`, `public.register_sheet`, `public.rider_request_change`, `public.approve_change_request`, policy `notifications_outbox_select`. New: triggers `customers_relink_conversations`, `notifications_outbox_copy_to_managers`.

**Test logins:** +91 90000 00110 (manager) and 00111 (accountant) of kitchen A; 00112–00119 are spare (00113–00115 are used by `tests/integration/wave2.test.ts`).

### D-157 Held-back items: billing-aware messages, import upgrades, outbox reliability (2026-11-06) (numbered D-136 on branch `held/db-final-r2`)
(First written as D-120; renumbered because wave 1 has D-120 and the waves use up to D-135.)
Decisions taken in code; each can be changed. Migrations `20261115000100`–`20261115000300`.

**Customer messages know how the customer pays (D-115)**
- Monthly (pay-later) customers never get the daily low-balance reminder (now checked by billing mode, not only by status) or the day-1/3/7 dues reminders (wave 2). Prepaid customers keep both.
- Instead, monthly customers get **one `statement_ready` message per month** for the month that ended: queued by the nightly run on the 1st–3rd (IST; the dedupe key `statement_ready:<customer>:<YYYY-MM>` makes it once), **only while the platform flag `customer_whatsapp` is on** (nothing is stored in Phase 1), and **only when something is still unpaid** for that month. "Still unpaid" counts payments made after the month ended (oldest charges are settled first). No kitchen setting yet.
- A monthly customer's payment receipt is `payment_receipt_monthly` ("payment of ₹X received. Still to pay: ₹Y"), rewritten at outbox insert (`notifications_outbox_billing` trigger), so `post_recharge` is unchanged. Both new templates are money messages: they go to the payer (P5) as `_payer` variants. Refund notices and delivery credits keep their meal wording for now.
- **At-risk list:** a monthly customer is never flagged just for owing. New reason `dues_overdue`: part of the khata older than `kitchen_settings.dues_overdue_days` is still unpaid, where payments, credits and refunds settle the oldest charges first (charges = meals by service date, and negative adjustments such as opening dues). **Default 40 days** (a month of meals plus about 10 days to pay); owners can set 7–365 in Settings. `balance_out` stays prepaid-only, and the churn detail no longer shows a meal balance for monthly customers.

**Import (audit Phase 1 step 5)**
- **Chunks:** the web wizard sends 100 rows per call (about 1.3 s each locally; the `authenticated` statement timeout is 8 s) with one client-made batch id and the file position of each chunk's first row. The server is idempotent per row number: a retried chunk reports the first outcome and creates nothing. Chunks of one batch run one at a time (advisory lock). A failed run can be resumed ("Import the rest"). Old 4-argument calls still work.
- **Status column:** Active (blank) / Paused / Stopped (and common words: on hold, break, left, inactive, closed…). Paused = the subscriptions are created and paused open-ended through `private.apply_change` from the "Paused from" date; a blank or past date means from today (IST), never before the start date. A paused-from date alone means Paused. Stopped = the customer, address and opening balance or dues are saved without a subscription (so dues can still be collected); its plans are ignored with a warning.
- **More than one plan:** a "Second plan" column (same start date, tiffins and status) **and** repeated rows: the same phone and name as a customer saved earlier in the same file (any chunk) adds that row's plans. A repeated row that adds nothing is still `duplicate_in_file`; opening balance and dues go on the first row only (`balance_on_repeated_row`); a plan the customer already has from the file is `same_plan_twice`. A customer who existed before the import is still `already_exists` (no merging into old customers).
- **Diet:** meals are cooked to the plan's diet. A blank diet takes the first plan's diet; a written diet that differs from a plan's diet is saved as written and reported as a warning (preview and result), never an error.
- The start date default is the IST date on the server (as before) and in the template; the template has a second example row and every column filled in the first. No Route column (wave 3 adds it; the example rows are filled by header and already have a Route value).
- **A retried chunk reports what the first call did:** a saved row counts as a new customer when it is the first saved row for that customer in the batch, otherwise as a merge, and its warnings come back from `import_rows.warnings`. So the wizard's totals and warnings are right after "Import the rest".
- **The Status column is only matched on exact headers** (Status, Current status, Subscription status, the template's header…), never by "contains" and never "State": an address State or a Payment status column in an old file is left unmapped, so files that imported before still do.

**Outbox (audit Phase 2 step 6, item 41, mock half of item 10)**
- A row in `sending` for more than **10 minutes** is stuck: the `tiffin-outbox-stuck` job (every 5 minutes) puts it back to `pending` (the claim counted as an attempt; after 5 it is `failed`). A stuck row that already has a provider id is marked `sent` instead.
- **Never sent twice:** `wa_complete_outbox` stores the provider message id in the same statement that marks the row sent, and ignores any later completion for a sent row (a failure report, a retry, a duplicate). Logging into the conversation can no longer roll the send back. The worker sends the row id to Meta as `biz_opaque_callback_data` (`outbox:<id>`): Meta echoes it on status webhooks, and `wa_message_status` then marks an unrecorded row sent. After a successful provider call the worker only retries recording it (7 tries over about 30 s) and never reports a failure. If the webhook cannot record a status that carries `outbox:<id>` (sent, delivered or read), it answers **503** so Meta delivers it again (statuses are idempotent; messages in the same delivery are deduplicated). If the status webhook wins the race, the worker's late success report still adds the conversation copy once. Remaining risk: one repeat if the database cannot take the worker's record for those ~30 s **and** none of Meta's retried status webhooks lands before the 10-minute stuck sweep re-queues the row (Meta's retry spacing is not under our control).
- **Mock is not sent:** in `WHATSAPP_MODE=mock` rows are `mock` (new status), the conversation shows mock messages as "test mode, not sent", bot replies in mock mode are logged as `mock`, `rider_today.otp_sent` counts only real `sent` rows (not pending, stuck or mock), and admin metrics count `whatsapp_sent` and `whatsapp_mock` apart. `outbox_failed` now includes stuck rows (`outbox_stuck` alone). Both count WhatsApp rows only, like the sweep (other channels have their own claim and recovery).

**Overlaps with other waves (for the merge)**
- `public.rider_today`: wave 1 (`20261107000500_vendor_first_engine`) redefines it with the same otp_sent rule plus `changed`/`changed_at` and skipped meals left out of `diets`. `20261115000300` therefore does not re-create it: it patches the live definition's otp_sent test (`pending/sent/sending` → `sent`), is a no-op on wave 1's body and fails loudly on any other body.
- `whatsapp-outbox/index.ts`: wave 1 also edits it (try/catch around `loadWaConfig`, comment "Mock mode still records a send as sent"); keep the try/catch and drop that comment.
- Import: wave 3 riders adds a `Route` column (header and field) and wave 2 web rewrites the same wizard and page (`LEAD_ROLES` guard, billing/dues preview). Keep this preview/plans API, take wave 2 web's guard (`import_customers` already allows managers) and its preview columns.
- Wave 5's template pack needs `TEMPLATE_SAMPLES` for the four new templates and a regenerated CSV.
- Wave 3 riders' `push_complete_outbox` marks mock pushes `sent`; either move it to `mock` or treat push as the exception to "mock is never sent".

**Test logins:** +91 90000 00170–00179 are spare (00170 is used by `tests/integration/held-db.test.ts`).
### D-158 Engine health: heartbeats, ops-health and what "healthy" means (vendor-first wave 3, ops) (numbered D-128 on branch `wave3/ops-retry`)
- The engine jobs (`tiffin-lock-due-slots`, `tiffin-nightly`, `tiffin-owner-summary`, `tiffin-purge`) run through `private.run_job`, which stamps `engine_heartbeats` only when the job finished. A failure still rolls back and is logged by pg_cron; nothing is swallowed. `tiffin-storage-retention` (an Edge Function) reports with `ops_heartbeat`.
- **Healthy** = the lock job finished within 5 minutes, nightly and summary within 26 hours, all three scheduled and active; no slot more than 5 minutes past its cutoff with counted, unlocked orders and no count snapshot (non-suspended kitchens, last 7 days to tomorrow; slots with no orders are ignored, so closed days never alarm); no critical job (lock, nightly, summary) whose latest finished run failed; no open wave 1 `engine_errors` row (`resolved_at is null`) seen in the last 26 hours. A job that has never run counts from when its heartbeat row was created (the migration), so a fresh project is not red for a day.
- **Engine errors** are what really breaks: wave 1's nightly steps, lock, run building and stock use catch their failures and only record them in `engine_errors`, so pg_cron sees success and the heartbeat stays fresh. An open row stays red until the same work succeeds (wave 1 resolves it), the owner/admin dismisses it, or it has not been seen for 26 hours (a daily step that failed at 00:30 stays red until the next night: a 15-minute window would have turned it green by 00:45). Older open rows stay on the admin tile. Freeze now closes the slot's `lock` error (`resolve_engine_errors`), as the lock job does after a lock.
- **Failed cron runs:** a failure is cleared by the next successful run or by a heartbeat stamped after it (a manual `select private.run_job(...)` rerun writes no cron log row). Only the critical jobs make the platform unhealthy; other `tiffin-*` jobs whose latest run failed (outbox, churn, weather, ad conversions, ...) are warnings on the tile and `job_warnings` in ops-health.
- `ops-health` is public (no JWT, for free uptime pingers) and returns booleans and counts only, 200 or 503, cached 15 seconds per function instance; `OPS_HEALTH_KEY` required in production (D-166). The admin tile (`engine_health`, admins only) shows names, dates and errors.

### D-159 Freeze now (owner) (numbered D-129 on branch `wave3/ops-retry`)
- A slot card shows "Count not frozen" 5 minutes after its cutoff when it has orders and no lock, on web and mobile. Owners get **Freeze now** (`freeze_slot`), staff see the banner only. It runs the one lock path (`private.lock_slot`, idempotent) plus the same balance sync as the job; it refuses before the cutoff (`before_cutoff`), beyond 7 days back (`out_of_range`, ops can still run the job) and for suspended kitchens (`kitchen_suspended`). The audit log shows who froze it (the `count_snapshots` insert carries the owner as actor).
- Managers (D-117, wave 2): wave 2's `expand_roles` makes `require_role('{owner}')` accept managers, so the SQL needs no change; when merging, show Freeze now for `owner` or `manager` (web `canFreeze`, mobile `role === 'owner'`).

### D-160 A smaller audit log (numbered D-130 on branch `wave3/ops-retry`)
- Updates on personal-data tables store only the changed keys plus identity keys (`id`, `kitchen_id`, `customer_id`, `user_id`, `run_id`, `route_id`, `subscription_id`, `new_customer_id`); inserts and deletes keep whole rows; other tables keep full copies. Personal-data tables and keys: `private.audit_personal_keys` (customers, addresses, customer_health, complaints, delivery_stops, delivery_runs, kitchen_reviews, kitchen_switch_requests, leads, vendor_applications, member_invites, members, offices).
- Not audit events: rider location pings (`delivery_runs` updates that only move `last_lat`/`last_lng`/`last_seen_at`) and updates that only touch `updated_at`.
- Never copied: `otp` (delivery codes; the security finding), `phone_e164` (invites) and `contact_phone_enc` join `phone_enc`/`phone_hash`/`token_hash`; values already logged were replaced with `"[erased]"` once.
- Measured in pgTAP 14: 30 pings plus 10 customer edits store 2.8 kB instead of 41 kB (about 7%).
- `audit_log` stays append-only. The only update allowed is the erasure scrub: with the session flag `tiffin.audit_scrub = 'on'` (set only by `private.scrub_customer_audit`) values may be replaced by `"[erased]"`, with the same keys and nothing else changed. Deletes and truncates are still refused.

### D-161 Real erasure (numbered D-131 on branch `wave3/ops-retry`)
- `erase_customer` (any path that sets `customers.deleted_at`) now also: removes their delivery GPS, failure notes and proof-photo paths (photos queued in `storage_purge_queue` and deleted by `storage-retention`), complaint text and photo, review comment, switch-request reasons; blanks their import row; deletes their WhatsApp conversation and messages (if another live customer of the kitchen shares the number, D-118, the conversation is only unlinked); deletes outbox messages to them; then replaces every personal value in their audit rows with `"[erased]"`. Also: money messages about them rerouted to their payer (P5, `payload.eater_customer_id`) are deleted, and owner alerts that name them (`payload.customer_name`/`eater_name` equal to their old name, same kitchen) keep the alert with the name replaced by `"[erased]"`.
- Kept: ledgers, counts, orders, stops (status and outcome), complaints (category, status), reviews (rating), consents, audit rows (scrubbed, never deleted). Their platform lead: see D-164.

### D-162 Retention defaults (numbered D-132 on branch `wave3/ops-retry`)
- `platform_settings` key `retention`, on by default: proof photos 90 days, dispatch photos 30, notebook-import photos 7 (closes the D-111 gap), finished outbox rows 90 (and expired ones once wave 2's `expires_at` exists), pg_cron run log 14. Receipts and purchase bills are money records and are kept. Floors: proofs 7, dispatch 2, imports 1, outbox 7, cron log 2 days. Admins change them with `admin_set_retention`.
- Photos are deleted only through the Storage API (`storage-retention`, daily 03:15 IST); SQL cannot delete storage objects. Rows that point at an expired photo stay; the screens show no photo.
- The audit log has no time-based retention (append-only); it shrinks through D-160.

### D-163 Hosted deploy and restore (numbered D-133 on branch `wave3/ops-retry`)
- Deploys go through `scripts/deploy.sh`: migrations with `db push` (never `--include-seed`), an explicit Edge Function allowlist (never `razorpay-mock`), and checks before anything changes: `PLATFORM_ENV` matches the target (by digest), no placeholder values from `.env.example`, no `RAZORPAY_ALLOW_LIVE` without the owner's approval, Vault keys present and not the dev keys, `functions_base_url` hosted https, `service_role_key` not the demo key, no seed logins. It refuses `config push`, `db reset` and seeds outright.
- Restore drill against hosted: `scripts/restore-drill.sh` with `DB_URL` restores into a staging copy (data replaced in one transaction, `tiffin-*` jobs paused meanwhile, `CONFIRM_WIPE` must repeat the target) and checks counts, ledger totals, cron jobs and that phones decrypt with the target's Vault keys. Storage files are not in database backups: proofs expire, receipts and bills need a monthly S3 copy (founder action).
- Every function directory must be on the script's `ALLOWLIST` or `NEVER` list; an unlisted one is refused before anything is written (not only by `--self-test`), so a merged branch cannot silently ship without its function. `--include-all` is passed to `db push` only when asked (branches merged out of timestamp order). The script runs on bash 3.2 (macOS) and falls back to `shasum -a 256`.
- Backups take their `.checks` in the dump's own snapshot (`pg_export_snapshot` + `pg_dump --snapshot`), so a dump of a busy production still matches its checks; the local drill compares the restored copy with those checks, not with the live database.

### D-164 Erasing a platform customer also erases their lead (numbered D-134 on branch `wave3/ops-retry`)
- When a customer who came through the platform (M7 lead with `customer_id`) is erased, the lead keeps its funnel (source, campaign, status, stage timestamps, chosen kitchen, `gclid`) for reporting, commission and ad conversions, and loses who they were: `name`, `phone_enc`, `phone_hash`, `phone_last4`, `address_text`, `lat`/`lng`, `notes`, `lost_reason`, `token_hash`, `bot_step`. Its audit rows (no `kitchen_id`) are scrubbed by `private.scrub_lead_audit`. A lead that never became a customer is still handled by an admin (mark lost, remove notes).

### D-165 A staging copy of production never contacts anyone (numbered D-135 on branch `wave3/ops-retry`)
- `scripts/restore-drill.sh` (staging-copy mode) cancels copied outbox rows that were `pending`/`sending` in the load transaction, and afterwards switches back on only the jobs that touch nothing outside the database (`tiffin-lock-due-slots`, `tiffin-nightly`, `tiffin-churn`, `tiffin-purge`, `tiffin-storage-retention`). Every other `tiffin-*` job (outbox, nudges, summaries, growth, late delivery, weather, ad conversions, and any job added later) stays paused and is listed; `RESUME_JOBS=yes` switches all of them back on, only for a staging copy with test data.

### D-166 ops-health key in production (numbered D-136 on branch `wave3/ops-retry`)
- `scripts/deploy.sh` refuses a production deploy while `OPS_HEALTH_KEY` is unset (a warning on staging): the free pinger's URL carries `?key=`. The function also caches its answer for 15 seconds, so a loop of requests cannot make every call run the health query during the 21:00 lock.
### D-167 Default rider and runs without a rider (wave 3, audit item 25) (numbered D-126 on branch `wave3/riders-final-2`)
- A new route's default rider (`private.default_rider`) is the kitchen's only rider; with **no rider, the owner** (small kitchens where the owner delivers); with two or more riders, nobody: the owner assigns. Existing routes without a rider in kitchens that have no rider were given the owner once (migration backfill).
- A rider who leaves (or becomes staff) is taken off routes and planned runs from today; they fall back to the same rule (trigger on `members`).
- Owners see today's runs that have no rider (`unassigned_runs()`) in the rider screens and take them with the existing `assign_run` ("always me" also sets the route's rider with `update_route`). `rider_today` is unchanged.

### D-168 Routes by area and the import Route column (wave 3, audit item 25) (numbered D-127 on branch `wave3/riders-final-2`)
- `assign_routes_by_area(kitchen, slot, rules, dry_run)` moves every address of an area (matched ignoring case and extra spaces) onto a route, for one slot (or both when the slot is null; the web screen does one slot at a time). A new route name creates the route; a rule may also set the rider. Preview (dry run) comes first in the UI.
- Routes that receive addresses are re-optimised from scratch (hand-placed pins on them are cleared: it is an explicit bulk action). Routes that only lose addresses keep their order.
- Slots already locked from today on are rebuilt at once (planned runs only, as `build_runs` does); a rebuild failure keeps the new routes and is reported (`rebuild_failed`), and "Plan / refresh runs" or the next lock rebuilds.
- Addresses of a slot = live subscriptions of that slot, upcoming orders (dated moves) and addresses already on a route of that slot.
- Import: an optional **Route** column (last in the template) places the customer's default address on that route for the plan's slots (both without a plan), creating the route if needed. It is a trigger on `import_rows`, so `import_customers` is unchanged; a bad route never fails the import (the address then joins a route at the next lock).

### D-169 Kitchen-fault credits from riders wait for the owner (wave 3, audit item 25) (numbered D-128 on branch `wave3/riders-final-2`)
- A kitchen-fault reason (`kitchen_late`, `food_issue`, `missing_meal`, `rider_issue`) recorded by anyone but an owner of the kitchen no longer posts a credit: the stop gets `credit_status = 'pending'` and the owners get an app alert (`stop_credit_request`, push + in-app list, never WhatsApp). The owner gives the meal back (`decide_stop_credit(..., true)`, credit at the price charged, same rule as before) or refuses it.
- An owner's own kitchen-fault failure credits at once (`credit_status = 'approved'`).
- Only owners decide for now; managers (D-117, wave 2) should be added to `decide_stop_credit` and `stop_credit_requests` when that role lands.
- Updates D-071 (kitchen-side failures credited automatically).

### D-170 The owner corrects a recorded stop (wave 3, audit item 25) (numbered D-129 on branch `wave3/riders-final-2`)
- `correct_stop(stop, status, reason, note)`: owner only, a note is required (kept on the stop as `correction_note`, plus the audit log), stops up to 7 days old, and only stops that already have an outcome (pending stops use the rider actions).
- `pending` = try again (a finished run reopens to `out`); `delivered` = it did arrive (proof `none`); `failed` with a reason.
- Credits follow, append-only: leaving a kitchen-fault failure reverses its credit with an `adjust` row (`ref_type 'stop_credit_reversal'`, ref = the credit); entering one posts a credit (the owner's decision is the approval). After a reversal, a new credit is keyed on that reversal (`delivery_stop_again` / `delivery_stop_order_again`), so every step stays idempotent.
- Door cash: moving a delivered stop away from `delivered` rejects its pending cash; confirmed cash blocks the change (`cash_confirmed`: reject or adjust the payment first).
- Known limit: tiffin counts recorded on the first attempt stay in the tiffin ledger (one row per stop).

### D-171 Cash handover per rider (wave 3, audit item 25) (numbered D-130 on branch `wave3/riders-final-2`)
- Owners see the door cash each person holds (`cash_handover`: pending list, plus confirmed and rejected in the last 7 days) and confirm it in one step (`confirm_rider_cash`, all pending or the listed payments). Each payment goes through `confirm_payment`, so recharges stay on one path.
- Whoever collected cash sees what they hold (`my_cash_handover`, names only, no phones).
- Owner only for now; managers (D-117) should be added when wave 2 lands. Rejecting a single payment stays on the customer's money panel.

### D-172 Owner push notifications without WhatsApp (wave 3, audit item 29) (numbered D-131 on branch `wave3/riders-final-2`)
- Owners register their phone (Expo push token, `register_device`) when the app starts; sign-out unregisters it. A token moves to whoever signed in last on that phone; at most 10 active devices per person. `member_devices` is not audited (no money/customer data, and `last_seen_at` changes on every start).
- Every member alert already queued for WhatsApp gets a `push` twin when the member has a device (trigger on `notifications_outbox`; `lock_slot`, `notify_owners` and the other writers are unchanged, and managers get pushes once wave 2 sends them the alerts). App-only alerts (`private.notify_owners_push`) are never sent on WhatsApp.
- While WhatsApp is live too, an owner may get both; a per-member channel setting can come later.
- `push-outbox` sends through the Expo Push API. `PUSH_MODE` unset = mock on a local stack, live on a hosted project (Expo needs no key; `EXPO_ACCESS_TOKEN` only with enhanced push security). Mock is refused on a hosted project (same PLATFORM_ENV rule as wave 1). Mock sends are recorded `sent` with `last_error = 'mock'`.
- Push rows older than 12 hours are dropped (`expired`); unregistered devices are switched off; failures retry 5 times with backoff; rows stuck in `sending` for 10 minutes are claimed again. Kicked every minute by `tiffin-push`.

### D-173 In-app alerts list (wave 3, audit item 29) (numbered D-132 on branch `wave3/riders-final-2`)
- `my_notifications()` lists a member's alerts of the last 30 days (kitchens they still belong to), each once (push twins hidden), with title/body rendered in the database (`private.member_alert_text`, English) so the list and the push say the same thing. Mobile: Alerts screen and the Today desk card. Read/unread is not tracked yet.

### D-174 Minimum app version (wave 3, audit item 26) (numbered D-133 on branch `wave3/riders-final-2`)
- `platform_settings` row `min_app_version` (enabled + `{version, android_url, ios_url, message}`), set by platform admins (`admin_set_min_app_version`, Admin → Mobile app). `app_config()` serves it to everyone, before login too (an old build may not be able to log in), and the app caches it for offline starts.
- The mobile gate first sends the rider's queued actions (a banner says so) and only then shows "Update required" with the download link; actions that need attention stay saved on the phone. The `x-app-version` request header from audit item 26 is not part of this track.

### D-175 A kitchen's first rider takes over from the owner (wave 3 review) (numbered D-134 on branch `wave3/riders-final-2`)
- When a kitchen goes from no rider to exactly one (a rider joins, or a member is made a rider), every route whose rider is an owner or nobody, and every planned run from today on with an owner or nobody as rider, moves to that rider (trigger `members_joined_routes`). Runs already out stay with whoever is delivering. With a second rider nothing moves; the owner assigns.
- Consequence: an owner who deliberately kept a route for themselves in a kitchen with no rider must hand it back after the first rider joins (one tap on the board).

### D-176 "Try again" is for today's stops only (wave 3 review) (numbered D-135 on branch `wave3/riders-final-2`)
- `correct_stop(..., 'pending')` raises `retry_today_only` for a run that is not today's (IST). Riders see only today's runs, so a past stop sent back to pending could never be finished. Older stops (up to 7 days) can still be corrected to delivered or not delivered. The web live board offers "Try again" only on today's board.

### D-177 Member alerts are owner alerts; shared phones release tokens (wave 3 review) (numbered D-136 on branch `wave3/riders-final-2`)
- Every member alert on this base is an owner alert (counts with money, customer names). `my_notifications` and `push_claim_outbox` serve a member's alerts only while that member is an owner of the alert's kitchen (`private.is_alert_role`: `owner`, and `manager` once wave 2 adds the role). A demoted owner stops seeing and receiving them; queued pushes for them find no device and are cancelled.
- `notify_owners_push` and the owner check in `do_fail_stop` (via `private.has_role`) follow the same rule, so managers count once wave 2's role expansion lands.
- Phones change hands: when a member who gets no alerts (staff, rider) signs in on a phone that still holds a push token, the app calls `release_device` and the token stops receiving anyone's alerts. Owners call `register_device`, which moves the token to them. The app forgets its saved token only after the server confirmed `unregister_device` / `release_device`, so an offline sign-out is repaired at the next sign-in.

### D-178 App version 1.1.0 and the update gate during a run (wave 3 review) (numbered D-137 on branch `wave3/riders-final-2`)
- `expo-notifications` adds native code, so the mobile app version is 1.1.0 (runtime version follows it). The first 1.1.0 build must be a store/EAS build; an `eas update` to 1.0.0 binaries would crash them at launch (docs/RELEASE.md).
- The minimum-version gate waits while the rider has a run today that is out, or planned with stops left (a banner says "finish today's deliveries first"), and while the rider queue is not yet sent.

### D-179 Smaller rules from the wave 3 review (numbered D-138 on branch `wave3/riders-final-2`)
- A rider's kitchen-fault credit request alerts the owner once per attempt (dedupe key includes the client op, or the failure time), so a second request after "try again" alerts again. Its payload carries `customer_id`.
- Erasing a customer clears `delivery_stops.correction_note` and `credit_note` and replaces the customer's name in member alerts (and their push twins) with "Deleted customer" (trigger `customers_erased_alerts`; `erase_customer` is unchanged).
- `assign_routes_by_area` rebuilds locked slots through `private.rebuild_locked_runs`, which uses wave 1's `private.resync_runs` (engine errors recorded and resolved) when it exists, else `build_runs`.
- Staff see the real credit state on the live board (pending / refused / credited, read from `delivery_stops.credit_status`).
## Vendor-first wave 3: safety (2026-11-06)

Implementation choices for the audit's work-order items 27, 33 and 37–41 (docs/VENDOR_FIRST_AUDIT.md). Migrations `20261112000100`–`20261112000700`; tests `supabase/tests/14_safety_wave3.test.sql`, `tests/integration/w3-safety.test.ts`, `tests/integration/public-forms.test.ts`.

### D-180 Phase flags in the screens and the entry points (numbered D-141 on branch `wave3/safety-final`)
- Seven platform switches, all **off** in Phase 1: `customer_whatsapp`, `customer_portal`, `online_payments`, `marketplace`, `growth`, `extras`, `kitchen_switching`. `public.feature_flags()` returns them to anyone (anon and signed in); a missing key is off, and other `platform_settings` rows (operational settings) are never exposed. Admins switch them on the new **Admin → Phase switches** page.
- What each one opens:
  - `customer_whatsapp`: the inbox (web nav and page, mobile tab), the WhatsApp invite on a customer, care settings (with `customer_portal`). Wave 2's outbox gate already holds customer messages while it is off.
  - `customer_portal`: `/c/[token]` and every `portal_*` function (gated once in `private.portal_customer`), "page link" controls on a customer.
  - `online_payments`: every payment link (owner, customer page, payer, WhatsApp bot), gated once in `private.payment_link_record`; the Payment link tab, pay buttons, the payout checklist item and the Commission admin page.
  - `marketplace`: `/find`, `/kitchens`, `/k/[slug]`, `kitchen_profile`, `kitchen_directory`, `submit_lead`, `lead_choose`, `lead_confirm`, the public listing settings, the "profile" and "listed" checklist items, Leads/Funnel/Reviews in admin. It needs `customer_whatsapp` too in practice (the lead confirmation link goes out on WhatsApp).
  - `growth`: `/vendors`, `submit_vendor_application` (so also the WhatsApp "Hi VENDOR" sign-up, `wa_vendor_apply`, which calls it), Vendor applications and Funnel in admin (wave 2's growth crons).
  - `extras`: Insights, festival specials (page and link, mobile card), the at-risk card, referrals on a customer, Complaint scores in admin.
- Pages of a switched-off phase answer **404** (`notFound()`); nav items disappear. Admin pages stay reachable by URL; only the admin menu is filtered (the Kitchen switching and Phase switches pages always show, since that is where the flags are turned on).
- The public kitchen page no longer returns the kitchen's location (it was ~110 m, roughly a home cook's home); the page never used it.
- Tests: pgTAP switches flags on inside its transaction; integration suites call `enableFlags()` (as the admin) and never switch a flag off, because files run in parallel.

### D-181 Vendor terms, data processing agreement and the operator on the legal pages (numbered D-142 on branch `wave3/safety-final`)
- `/legal/vendor-terms` and `/legal/dpa`: plain-language drafts, marked **DRAFT for a lawyer**, version `2026-11-draft-1`. The kitchen owner accepts both with one tick at onboarding (web and mobile). Owners of existing kitchens are sent to `/onboarding/terms` (web) or see an "Accept the vendor terms" card (mobile) until they accept; staff are never blocked.
- Recorded in the existing `consents` table: `customer_id` null, purposes `vendor_terms` and `data_processing`, basis `kitchen_owner`, channel `web` or `app`, `notice_version` = the document version, `recorded_by` = the owner. One row per document and version (idempotent), audited. Only the kitchen's **owner** can accept (not a deputy or manager); a stale version is refused (`terms_outdated`). Bumping `private.vendor_terms_versions()` (with the web and mobile constants and the pages) asks every owner again.
- The operator's legal name, address, grievance officer and contact come from `NEXT_PUBLIC_OPERATOR_NAME`, `NEXT_PUBLIC_OPERATOR_ADDRESS`, `NEXT_PUBLIC_GRIEVANCE_OFFICER`, `NEXT_PUBLIC_GRIEVANCE_CONTACT`. A `next build` against a hosted Supabase URL fails without the name and the contact (placeholders such as `[name]`, `(name)` or `example.in` do not count); builds against a local or LAN stack are not checked, so CI keeps working.
- The privacy policy now lists Cloudflare Turnstile (public forms).
- **Your call:** the operator details, the grievance officer, and a lawyer's review of `/privacy`, `/terms`, `/legal/vendor-terms`, `/legal/dpa` (liability, governing law, audit rights and retention periods are marked as placeholders).

### D-182 Revocable customer-page links (numbered D-143 on branch `wave3/safety-final`)
- The owner can **stop all links** of a customer (`revoke_customer_page_links`) or hand out **a new link that stops the old ones** (`rotate_customer_page_link`); a revoked link gets the same "expired" answer as a wrong one.
- **No automatic cap** on live links (review fix): a cap of 3 revoked links still queued in the outbox or sent in a recent message (a parent paying for several eaters gets one per eater per reminder). Links keep expiring (7 days, 14 from the trial flow); a leaked link is cut off with revoke or rotate.
- Owners only (with wave 2, managers too through `require_role('{owner}')`); staff, riders, other kitchens and admins cannot.

### D-183 Public forms: CAPTCHA, rate limits, and a pick confirmed on the phone (numbered D-144 on branch `wave3/safety-final`)
- `submit_lead`, `lead_choose` and `submit_vendor_application` are no longer callable by anon. The website calls the `public-forms` Edge Function, which checks a **Cloudflare Turnstile** token for the two forms (not for the pick: the lead token from the form is the proof) and calls the database as the service role with the caller's IP. Without `TURNSTILE_SECRET_KEY` the CAPTCHA is off **only on a local stack**; a hosted project refuses the forms (`captcha_not_configured`), like wave 1's fail-closed mocks.
- Rate limits (fixed windows; subjects stored only as keyed hashes, never raw IPs): lead form 10 per IP per hour, 30 per IP per day, 500 per hour in all, plus the existing 5 per phone per day; pick 20 per IP per hour, 5 per lead per hour, 3 confirmation messages per lead per day; vendor form 5 per IP per hour, 20 per IP per day, 200 per hour in all, 3 per phone per day. IP and overall limits answer `rate_limited`, phone and lead limits `too_many_requests`. The IP is Cloudflare's header, else the first `X-Forwarded-For`: best effort, which is why phone and overall limits back it up.
- **No number oracle:** picking a kitchen no longer converts the lead. It sends a `lead_confirm` WhatsApp link (24 h) to the phone and answers the same way for every number. The phone holder opens `/find/confirm/<token>`, which converts (unchanged `private.convert_lead`) and continues to the trial payment; "already a customer of this kitchen" is shown only to them. The confirmation is then **used up** (`lead_confirmations.used_at`): opening it again shows the booking (`already_confirmed: true`) but issues **no new page link**, so a forwarded message cannot undo the owner revoking the customer's links (review fix). The browser that confirmed still shows its saved booking.
- A phone whose open lead already picked a kitchen gets an ordinary shortlist for what was just typed (it used to get that kitchen back), and its pick answers "sent" without sending anything.
- The form needs the visitor's own location (a pin or a known area), and that location is used even if an older enquiry on the same phone had a pin, so a stranger never sees distances from someone else's home. Likewise the **area, budget and start date are the ones just submitted** (an earlier enquiry's values are replaced, not merged), and the answer echoes only the area this request gave (review fix: it used to return the area stored from the earlier enquiry). The lead token expires after 24 hours. Pick and confirm re-check that the kitchen still takes platform customers.
- `lead_confirm_v1` is the only template sent without WhatsApp opt-in: the person just asked for it by typing their number and agreeing to be contacted about the enquiry. It needs Meta approval like every template.

### D-184 Refunds are claimed before Razorpay is called (numbered D-145 on branch `wave3/safety-final`)
- `razorpay-refund` first calls `claim_refund_for_gateway` (owner): the same checks as before, then the row moves to `processing` under a row lock. A second click or tab gets `refund_in_progress` (HTTP 409) and never reaches Razorpay.
- Each claim of a `pending` or `failed` refund is a new **attempt** (`refunds.gateway_attempt`); Razorpay's idempotency key (`X-Refund-Idempotency`) is `<refund id>-<attempt>`, our refund id is the `receipt`, and the attempt goes in the notes. A definite refusal (a 4xx answer) releases the claim (`failed`, with the reason in `refunds.gateway_error`; retry or pay in cash). A timeout keeps the claim; the webhook settles it, or after 15 minutes without a Razorpay id the claim is stale and the owner can retry with the **same attempt and key**, so it cannot be refunded twice.
- Review fix: a refund that Razorpay accepted and later reported `refund.failed` kept its Razorpay id, so a retry could never be released, reclaimed or paid in cash. Claiming a failed refund now clears the earlier attempt's Razorpay id (the audit log keeps it), and release depends on the claim, not on an old id. A late `refund.failed` from an earlier attempt is ignored (`refund_stale_attempt`) instead of failing the attempt in flight.

### D-185 Route transfers are confirmed; commission on every payment path (numbered D-146 on branch `wave3/safety-final`)
- A captured online payment gets `payments.transfer_status = pending`. Razorpay's `transfer.processed`, `transfer.settled`, `transfer.failed` and `transfer.reversed` webhooks update it (matched by our payment id in the transfer's notes, else the transfer's `source`: the Razorpay order id or payment id), with the transfer id, the account it really went to and any error. Settled never steps back to processed.
- A payment link's transfers belong to its order, so the paid event now fills `payments.razorpay_order_id` (an M3 column nothing wrote), and the migration backfills it from stored paid events. Links created before the transfer notes existed are then still matched (review fix).
- A failed transfer queues `transfer_failed_v1` to the kitchen's owners and shows on **Admin → Commission** ("Route transfers needing attention"), as do transfers still pending a day after capture and transfers paid to another account than the kitchen's.
- Every payment-link path, the WhatsApp bot included, builds Razorpay's input from the same record (`linkInputFromRecord`), so the Route transfer is always the kitchen's share (amount minus any commission). Before, the bot path sent the whole amount. Still mock/test only; `RAZORPAY_ALLOW_LIVE` stays unset.
- **Your call (Razorpay setup):** subscribe the webhook to the four `transfer.*` events.

### D-186 Verified is separate from listed (numbered D-147 on branch `wave3/safety-final`)
- `kitchens.verified_at` / `verified_by` / `verification_note`: the platform team checked the FSSAI certificate (Admin → Kitchens → Verify FSSAI). A verified kitchen stays private until someone presses List.
- A person can list a kitchen only once it is verified (`not_verified`); verifying needs an FSSAI number (`fssai_required`); a listed kitchen cannot be un-verified (`kitchen_listed`). Kitchens already listed were backfilled as verified.
- Once verified, the owner can no longer change the FSSAI number, even while private (it used to lock only once listed, so it could change between the check and listing). The platform team still can.
- Owners see "FSSAI checked by Tiffin" in Settings and as a checklist step; the "Listed on the platform" step shows only once the marketplace is on. Suspending now asks for confirmation.

### D-187 The caller's IP for the public forms' rate limits (numbered D-148 on branch `wave3/safety-final`)
- `public-forms` takes Cloudflare's `cf-connecting-ip` first (Cloudflare overwrites any value the caller sends). Without it, X-Forwarded-For: every proxy appends the address it saw, so only entries our own proxies appended can be trusted. `PUBLIC_FORMS_XFF_HOPS=N` (Edge Function secret) takes the N-th entry from the right; a shorter chain gives no IP (then only the phone, lead and overall limits apply).
- Unset (the default, and locally), the left-most entry is used, then X-Real-IP. A caller can forge that entry and dodge the per-IP limits; the CAPTCHA and the per-phone, per-lead and overall limits still hold. Not defaulting to the right-most entry is deliberate: if that is a shared proxy address on the hosted platform, every visitor would share one per-IP bucket and the forms would close after 10 leads an hour.
- **Your call (before switching on `marketplace` or `growth`):** deploy `public-forms` to the hosted project, log the headers of one request (`cf-connecting-ip`, `x-forwarded-for`), and set `PUBLIC_FORMS_XFF_HOPS` if Cloudflare's header is missing.

## Merging wave 3 into m9-p5-p6 (2026-11-06)

### D-188 The marketplace needs customer WhatsApp too (merge of wave 2 and wave 3 safety)
- Safety's kitchen pick (`lead_choose`) no longer makes the customer: it sends the lead a `lead_confirm` WhatsApp message with a link, and only `lead_confirm(token)` creates the customer (D-183). Wave 2's outbox gate cancels every message to a customer, lead or applicant while `customer_whatsapp` is off (D-156). Together, a website visitor with `marketplace` on and `customer_whatsapp` off was told "confirmation sent" and nothing ever arrived.
- Chosen: `lead_choose` also calls `private.require_feature('customer_whatsapp')` and answers `feature_disabled` (the website shows its "not open yet" text) unless both flags are on (`20261130000500_merge_safety.sql`, tested in `21_merge_safety`). The gate stays as it is; `lead_confirm` keeps going out without opt-in outside the 24-hour window (`CUSTOMER_TEMPLATES_WITHOUT_OPT_IN`), because the person just asked for it.
- Alternative not taken: exempt `lead_confirm` from the gate. That would send platform WhatsApp messages in Phase 1 while every other customer message is off, which the phase switch exists to prevent. **Your call** if you want the website pick open before customer WhatsApp: then the admin flag screen should refuse `marketplace` without `customer_whatsapp`, or the pick needs another channel (SMS).
- Also decided at this merge (no owner input needed): an erased customer's WhatsApp chat on a shared phone moves to the other customer on that phone (wave 2's D-118 relink) with ops' clean slate, rather than being unlinked (ops); a mock push is recorded as `mock` like a mock WhatsApp send (D-157); `referral_invite` / `referral_join` stay anon with their own limits (wave 5) rather than moving behind `public-forms`.


## Growth: getting customers (2026-12-24)

The plan, the competitor research and its sources are in `docs/GROWTH.md`; the milestones are G1 – G5 in `docs/PLAN.md`.

### D-189 The public website: SEO pages, front page and domain (G1)
- **Built (defaults, no input needed):** a city page `/tiffin-service/bhubaneswar`, one page per area (`/tiffin-service/bhubaneswar/<area>`, the 31 rows of `public.areas`) and a price guide (`/price`). Their data is one anon RPC, `marketplace_overview()`, behind the `marketplace` flag like the directory: per area the number of listed kitchens that deliver there (the same rule as `kitchen_directory`: the area centre inside the kitchen's own service radius), the lowest price, diets, meals and the five nearest areas; per diet and meals the min, median and max price and the median meals a week. Aggregates only: never a kitchen's location, id or phone (home kitchens are people's homes).
- **No thin pages in Google:** an area no kitchen reaches yet still has a page (it takes the lead, and the waitlist shows recruiting where to go) but is `noindex` and not in the sitemap. The price guide is `noindex` below 3 listed kitchens, so one kitchen's prices are never presented as the city's.
- **Structured data:** kitchen pages are `FoodEstablishment` with their plans as offers (price per meal), FSSAI number as identifier, area and city but no street address or map position; `aggregateRating` and up to 5 reviews only once there are reviews. The reviews come only from customers who received meals, and the reviewer is a third party to the kitchen, so Google's 2019 rule against "self-serving" review stars does not apply (it covers a business marking up reviews of itself). City and area pages carry `ItemList`, `BreadcrumbList` and `FAQPage` (FAQ rich results are now limited to authoritative sites, so that markup is cheap insurance, not the goal).
- **Canonical links everywhere:** `/kitchens?area=…` folds into `/kitchens`; `/tiffin-service/bhubaneswar/KIIT-Square` redirects to `kiit-square`; `/tiffin-service` redirects to the city page.
- **Front page:** a signed-out visitor on `/` goes to the city page while `marketplace` is on, else to `/login` as before. Signed-in people still get their dashboard. robots.txt keeps customer pages (`/c/`), confirmation links, referral join links and every signed-in screen out of search results.
- **Attribution:** one campaign code per page, `web-seo-<page>` (e.g. `web-seo-patia`, `web-seo-city`, `web-seo-price`): the form button opens `/find?src=website&c=web-seo-<page>` and, while `customer_whatsapp` is on, the WhatsApp button sends `Hi TIFFIN web-seo-<page>` (the bot reads `web-` as a website lead), so the funnel shows SEO leads per page whichever button was used.
- **Your call: the domain.** `NEXT_PUBLIC_SITE_URL` must be the address people and Google see. Recommended: one short `.in` domain for the website (e.g. "tiffinbhubaneswar.in"); the vendor app can stay on the same deployment (its screens are disallowed in robots.txt and need a login) and move to `app.<domain>` later without breaking the website's links.

### D-190 A kitchen's own link brings the kitchen's own customer ✅ decided 2026-12-24
- Today a kitchen page's "Start a trial" goes to `/find?kitchen=<slug>`, which makes a platform lead, so a customer who found the kitchen through the kitchen's own Instagram, Google profile or WhatsApp status becomes `platform_sourced`. Commission is 0 (P6), so nothing is charged yet, but once a rate is set kitchens would pay for their own customers and stop sharing their pages.
- **Recommended:** a per-kitchen "own link" (`/k/<slug>?via=own`, shown on the owner's Share screen) that starts the kitchen's own customer the way the referral join does (`source 'web'`, never platform-sourced, D-147), and the platform's own channels (SEO pages, ads, posters) keep going through `/find`. Not built in G1. **Your call** before any commission rate is switched on.
- **From G2 (D-193) until the decision:** the own link existed and only tagged what it brought: its "Start a trial" carries campaign `own-<slug>`, so the funnel shows how many leads each kitchen brought itself. The lead still went through `/find` and became platform-sourced; the decision below treats `own-` leads differently without changing any printed QR code.
- **Decided by you (2026-12-24): yes, customers who come through a kitchen's own link are the kitchen's own.** Built in `20261224000300_own_link_customers.sql` (tests: `supabase/tests/24_own_link.test.sql`, `tests/integration/m7.test.ts`):
  - **What counts:** the kitchen page opened through the owner's link or poster (`/k/<slug>?via=own`) sends the website form the campaign `own-<slug>`. `submit_lead` keeps that kitchen on the lead (`leads.own_kitchen_id`, read back by `private.own_link_kitchen` with the same 60-character cut as `ownCampaign`). Every website visit sets it again, so the latest visit wins: a later visit through the platform's pages, ads or posters clears it. Only plain website visits count (a platform poster or ad given an `own-` code by mistake never does). The WhatsApp bot, lead intake, the platform team and kitchen switching leave it alone.
  - **Matching:** that kitchen comes first whenever it can take the lead, so it is always in the shortlist, and the website shows only it. When it cannot take the order (area, meal times, space, or not taking customers through the platform), the visitor sees the kitchens nearby; a kitchen picked there gets a platform customer.
  - **Conversion:** `convert_lead` makes the kitchen's own customer whenever the picked kitchen is the lead's own-link kitchen, whatever the channel of the pick: `source 'web'`, never `platform_sourced`, so no commission (`payment_link_record`) and no switching kitchens through the platform. Owners and managers get `own_link_customer_v1` (new template: submit it to Meta) instead of `new_platform_customer_v1`. The website trial is paid first, so these customers start prepaid like platform customers; the owner can switch them to monthly.
  - **Kitchens not on the marketplace (added 2026-12-24, at your request):** a kitchen that does not take customers from the platform can still take trial bookings through its own link and poster. The switch is `kitchens.accepts_own_link_leads` ("Take trial bookings through my own link and poster"), in Settings → Profile & listing on the website and on the app's Share screen. It is owner only and audited, and it is off by default (`20261224000400_own_link_only.sql`, tests `supabase/tests/25_own_link_only.test.sql` and `tests/integration/m7.test.ts`).
    - Whether a lead may book a kitchen is decided only by `private.kitchen_takes_lead`: platform customers need `accepts_platform_leads`; the lead the kitchen's own link brought also books a kitchen with the switch on. Matching, the website pick, the confirm link and the WhatsApp pick all use it. The confirm link and the WhatsApp pick check it again when used, so a kitchen that switches off, or a visitor whose latest visit came through the platform's pages, books no trial there: such a kitchen never gets a platform customer.
    - The platform sends such a kitchen nobody else, and kitchen switching never offers it. Taking platform customers keeps own-link bookings on (shown as on and locked).
    - Its page and directory entry stay as they are (listing still needs the FSSAI check, D-186). A plain visit to it reads "This kitchen isn’t taking new customers through this page right now", and offers kitchens nearby, as for a kitchen with both switches off. Before, such pages wrongly said "full". `kitchen_profile` gives each kind of visit `booking.platform` / `booking.own_link`: `open`, `full` or `off`.
    - When the kitchen cannot take an own-link visitor (area, meal times or space), the visitor sees the platform's kitchens nearby, as for every own link.
  - The funnel still shows each kitchen's own link (`own-<slug>`); the lead's log records `own_link` on the pick.

### D-191 Customer app: scope and login (G4, proposed)
- A separate store app for customers ("Tiffin Bhubaneswar"): find a kitchen and start a trial, today's meal, skip and pause before the cutoff, pay, balance and statements, reviews and referrals. The website and WhatsApp stay the way most customers come in; the app is for regulars.
- **Login:** phone code (same Supabase Auth and login screens as the vendor app). The proven phone (`private.session_phone()`, D-139) finds that person's customers by phone hash; several customers can share a phone (D-118), so the app lists all of them and the person picks (no "one customer per phone" anywhere). New signed-in RPCs (`my_customers()` …) reuse the `portal_*` logic, so the customer page and the app cannot drift. Behind `customer_portal` (plus `marketplace` for discovery, `online_payments` for paying).
- **Your call:** separate app (recommended: different audience, store listing and permissions) or customer screens inside the vendor app.

### D-192 Rider app: a separate store app from the same code (G3, proposed)
- Built from `apps/mobile` with a build-time `APP_VARIANT=rider`: own name, icon, bundle id / package (`…rider`), and its own EAS update channel and runtime version, so an over-the-air update for one app never reaches the other. It shows only login and rider mode (`rider_today`, the offline queue, photos, cash), the same RPCs and tests as today.
- The vendor app keeps rider mode for owners who deliver themselves (D-167). Riders who are also staff use the vendor app.
- **Your call:** confirm the split; it needs a second App Store / Play listing (a new bundle id, so a new TestFlight app).

### D-193 Sales and marketing on mobile (G2, 2026-12-24)
- **Platform screens inside the vendor app** (not another app). Platform admins (their own `platform_admins` row, read under RLS as the web does) get "Platform team":
  - the lead console, with the web's filters;
  - a lead page: show the number (logged), call or WhatsApp, re-run matching, place with a listed kitchen nearby, waitlist, reopen, mark lost with a reason, timeline;
  - a lead from a call or walk-in;
  - the funnel and demand gaps (7, 30 or 90 days, IST);
  - vendor applications: show the number (logged), approve or withdraw (admin log, reason needed to withdraw), mark contacted, reject, notes;
  - posters.
  These are the web admin's RPCs, and every one checks `private.require_admin()`. The app only hides what a phase doesn't use, with the web menu's rules. An admin without a kitchen starts on the platform home ("Set up a kitchen" is still there); one with a kitchen opens it from Account.
- **Posters decide at scan time.** The QR holds `<site>/p/<code>`. That address:
  - opens WhatsApp `Hi TIFFIN <code>` when `customer_whatsapp` is on and the number is set;
  - else opens the form (`/find?src=…&c=<code>`) while `marketplace` is on;
  - else shows a "starting soon" page.
  So a printed poster keeps working as phases switch on. Codes follow the bot (`campaignCode` in `@tiffin/core`, held to `parseEntry` by `tests/integration/lead-bot.test.ts`):
  - `ig-`/`fb-` Instagram, `gads-` Google Ads, `web-` website, `ref-` referral, `jd-` Justdial on WhatsApp;
  - anything else is WhatsApp, or "other" on the form;
  - codes containing the word "vendor" are refused (the bot treats them as vendor sign-ups).
- **Printing is a web page:** `/poster/hi/<code>` and `/poster/k/<slug>` (one A4 page, "Print or save as PDF"). They are public but noindex and disallowed in robots.txt. The app opens them in the browser, so it needs no print module and no new store build. The app draws QR codes with plain views; `qrcode` is JavaScript only.
- **Share your kitchen (owners and managers):** shown only when `marketplace` is on, the kitchen is listed (`status = 'active'`) and `EXPO_PUBLIC_WEB_URL` is set. It holds:
  - a QR code and share button for `/k/<slug>?via=own`;
  - the kitchen poster (from ₹ per meal, trial, FSSAI number).
  Customers who start a trial through the own link are the kitchen's own (D-190, decided 2026-12-24).
- **Google reviews:** `kitchens.google_review_url`.
  - Set by the owner only (column grant plus the `kitchens_update` policy).
  - Must be https on Google's own hosts, at most 320 characters; changes are audited.
  - "Ask for a Google review" on a customer's page (owner or manager, the roles that see full numbers) opens the owner's own WhatsApp with a thank-you and the link.
  - Nothing goes through the platform number, so it works in Phase 1. Reviews are never rewarded (Google's rules).
- **Sign-in routing:** the app stays on the login screen until the account's kitchens and admin role are loaded. Each protected group of screens says where it sends people (`redirectTo`), because Expo Router's own fallback takes routes in file-name order, which sent an admin without a kitchen to "Set up your kitchen".
