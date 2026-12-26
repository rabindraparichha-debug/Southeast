# WhatsApp message templates (submit to Meta)

Meta only lets us message a customer outside the 24-hour customer-service window with **approved templates**. The worker (`supabase/functions/whatsapp-outbox`) picks a template automatically when the window is closed. Inside the window it sends the same content as a normal message.

**Source of truth:** `supabase/functions/_shared/templates.ts`. The names, parameters and wording below must match it exactly. Change both together; `tests/integration/template-pack.test.ts` fails when they drift.

**Ready-to-submit pack:** [`docs/whatsapp-templates.csv`](whatsapp-templates.csv) has one row per template and language (42 templates sent through the outbox, plus the login code), with category, audience, body, number of variables, a sample value for each variable, quick-reply buttons and a `checks` column. It is generated from `templates.ts` and the sample payloads in `supabase/functions/_shared/template-pack.ts` (D-154): after changing a template run `UPDATE_TEMPLATE_PACK=1 pnpm --filter @tiffin/integration-tests exec vitest run template-pack.test.ts` and commit the CSV. Use the `example_N` columns as Meta's "sample content" (or Twilio's `variables`). Rows with status `draft` (Odia, Hindi) wait for the native-speaker review (D-057).

**Before submitting, read the `checks` column.** Meta's guidelines say a body should not start or end with a variable; most of our bodies start with `{{1}}` (the kitchen name) and a few end with a link or the kitchen's text. Meta may accept them as they are; if it rejects one, add a word before or after the variable (e.g. `From {{1}}: …`), bump the template version (`_v2`) and change `templates.ts` in the same commit.

| Status | Languages |
|---|---|
| Ready to submit | English |
| ⏳ Drafts, review by a native speaker before submitting (D-057) | Odia (`or`), Hindi (`hi`) |

**Also confirm in Meta Business Manager:**
- **Language code `or`:** that Odia is offered under that code.
- **Category:** utility templates are cheaper than marketing ones, and Meta may re-categorise a template it considers promotional.

## Customer templates

| Name | Category | Body (English) | Parameters | Quick replies |
|---|---|---|---|---|
| `payment_receipt_v1` | Utility | `{{1}}: payment of {{2}} received for {{3}} meals. Balance: {{4}} meals. Thank you!` | kitchen, amount, meals, balance | – |
| `refund_notice_v1` | Utility | `{{1}}: a refund of {{2}} for {{3}} unused meals has been created. You will be told when it is paid.` | kitchen, amount, meals | – |
| `refund_receipt_v1` | Utility | `{{1}}: your refund of {{2}} has been paid ({{3}}).` | kitchen, amount, method | – |
| `payment_receipt_monthly_v1` | Utility | `{{1}}: payment of {{2}} received. Still to pay: {{3}}. Thank you!` | kitchen, amount, amount still owed (monthly / pay-later customers) | – |
| `statement_ready_v1` | Utility | `{{1}}: your bill for {{2}} is ready: {{3}} meals, {{4}}. Still to pay: {{5}}. Please pay the kitchen.` | kitchen, month ("November 2026"), meals, amount charged, amount still owed (monthly customers, sent on the 1st–3rd only while something is unpaid) | – |
| `low_balance_v1` | Utility | `{{1}}: you have {{2}} meals left. Reply PAY to recharge.` | kitchen, meals (prepaid customers only) | – |
| `dues_reminder_v1` | Utility | `{{1}}: {{2}} is due for {{3}} meals. Reply PAY to pay now.` | kitchen, amount, meals (prepaid customers only) | – |
| `tomorrow_menu_v1` | Utility | `{{1}}: tomorrow's menu ({{2}}): {{3}}. Not eating? Tap Skip before the cutoff.` | kitchen, date, dishes | `Skip tomorrow` (payload `nudge_skip\|<date>`), `Keep` (`nudge_keep`) |
| `kitchen_message_v1` | Utility | `Message from {{1}}: {{2}}` | kitchen, text | – |
| `kitchen_update_v1` | Marketing | `Update from {{1}}: {{2}}` | kitchen, text | – |
| `on_the_way_v1` | Utility | `{{1}}: your {{2}} is on the way with {{3}} (stop {{4}} of {{5}}). Delivery code: {{6}}. Share it only when you receive your tiffin.` | kitchen, lunch/dinner, rider first name, stop, stops, 4-digit code | – |
| `trial_followup_v1` | Marketing | `{{1}}: hope you are enjoying your trial meals! Continue with {{2}}: {{3}} meals for {{4}}. Pay here: {{5}}` | kitchen, plan, meals, amount, link | – |
| `delivery_credit_v1` | Utility | `{{1}}: sorry, your {{2}} on {{3}} could not be delivered. {{4}} meal(s) have been added back to your balance.` | kitchen, lunch/dinner, date, meals | – |
| `low_balance_payer_v1` | Utility | `{{1}}: {{2}} has {{3}} meals left. Pay for them here: {{4}}` | kitchen, eater name, meals, payer page link | – |
| `dues_reminder_payer_v1` | Utility | `{{1}}: {{2}} is due for {{3}} ({{4}} meals). Pay here: {{5}}` | kitchen, amount, eater name, meals, payer page link | – |
| `payment_receipt_payer_v1` | Utility | `{{1}}: payment of {{2}} received for {{3}} meals for {{4}}. Their balance: {{5}} meals. Thank you!` | kitchen, amount, meals, eater name, balance | – |
| `payment_receipt_monthly_payer_v1` | Utility | `{{1}}: payment of {{2}} received for {{3}}. Still to pay: {{4}}. Thank you!` | kitchen, amount, eater name, amount still owed | – |
| `statement_ready_payer_v1` | Utility | `{{1}}: the {{2}} bill for {{3}} is ready: {{4}} meals, {{5}}. Still to pay: {{6}}. See it and pay here: {{7}}` | kitchen, month, eater name, meals, amount charged, amount still owed, payer page link | – |
| `refund_notice_payer_v1` | Utility | `{{1}}: a refund of {{2}} for {{3}} unused meals of {{4}} has been created. You will be told when it is paid.` | kitchen, amount, meals, eater name | – |
| `refund_receipt_payer_v1` | Utility | `{{1}}: the refund of {{2}} for {{3}} has been paid ({{4}}).` | kitchen, amount, eater name, method | – |
| `festival_special_v1` | Marketing | `{{1}}: festival special on {{2}} ({{3}}): {{4}}. {{5}}` | kitchen, date, lunch/dinner, dish, "Included in your meal." or "Add-on ₹X: message the kitchen to order." | – |
| `complaint_credit_v1` | Utility | `{{1}}: sorry about the problem ({{2}}). We have added {{3}} free meal to your balance. The kitchen will also reply.` | kitchen, complaint category, meals | – |
| `weather_delay_v1` | Utility | `{{1}}: {{2}} is expected around {{3}} time on {{4}}. Your tiffin may be a little late. Thank you for your patience.` | kitchen, "Heavy rain" / "Severe heat" / "Heavy rain and heat", lunch/dinner, date | – |
| `referral_reward_v1` | Utility | `{{1}}: thank you! {{2}} free meal(s) added to your balance {{3}}.` | kitchen, meals, "for joining with a friend's code" or "because <name> joined with your code" | – |
| `kitchen_switch_v1` | Utility | `{{1}}: welcome! Your move from {{2}} is approved. Meals here start from {{3}} once your trial is paid. Your page: {{4}}` | new kitchen, old kitchen, date, customer page link | – |

## Platform templates (people who are not a kitchen's customer yet)

Sent from the platform number with no kitchen name. Leads and vendor applicants get them only if they opted in.

| Name | Category | Body (English) | Parameters | Quick replies |
|---|---|---|---|---|
| `lead_welcome_v1` | Utility | `Namaskar {{1}}! Thanks for your tiffin enquiry. Tap below and we will show you home kitchens near you with space.` | first name | `Find my tiffin` (`lead_start`) |
| `lead_reminder_v1` | Marketing | `Namaskar! The kitchens we found near you still have space: {{1}}. Tap below to see them again.` | kitchen names | `Show kitchens` (`l_show`) |
| `lead_confirm_v1` | Utility | `Namaskar {{1}}! To start your trial of {{2}} meals with {{3}}, open this link: {{4}} If you did not ask for this, ignore this message.` | first name, trial meals, kitchen, confirmation link (`/find/confirm/<token>`, 24 h) | – |
| `vendor_welcome_v2` | Utility | `Namaskar {{1}}! Thank you for applying to Tiffin OS. It is free. Our team will call you to approve your number; after that, log in with this number to set up your kitchen: {{2}}` | first name, link | – |
| `vendor_nudge_v1` | Utility | `Namaskar {{1}}! Your next step on Tiffin OS: {{2}}. Open: {{3}}` | first name, next step, link | – |

`vendor_welcome_v2` replaces `vendor_welcome_v1` (wave 4: new kitchens need approval first; submit v2 to Meta before deploying). `vendor_nudge_v1` with the step "log in … and create your kitchen" is sent only once the applicant's number is approved (or vendor signup is open).

## Kitchen-owner templates (English)

| Name | Category | Body | Parameters |
|---|---|---|---|
| `owner_summary_v1` | Utility | `{{1}} for {{2}}: lunch {{3}} meals, dinner {{4}} meals (preview until cutoff). Collections today: {{5}}. Low stock: {{6}}.` | kitchen, date, lunch, dinner, collections, low-stock items |
| `stock_alert_v1` | Utility | `{{1}} stock alert: {{2}}. Details are in the app.` | kitchen, alert ("Toor dal is low: 4 kg left (minimum 5 kg)", "Toor dal price up 25% (₹120 → ₹150 per kg)", "stock-take found Toor dal short by 1 kg (Spilled)") |
| `production_sheet_v1` | Utility | `{{1}} final count for {{2}} {{3}}: {{4}} meals (veg {{5}}, non-veg {{6}}, Jain {{7}}). Packing list is in the app.` | kitchen, date, slot, total, veg, non-veg, Jain |
| `new_platform_customer_v1` | Utility | `{{1}}: new customer from Tiffin platform: {{2}} ({{3}}), {{4}}, trial of {{5}} meals. They are in Customers in the app.` | kitchen, customer, area, plan, trial meals |
| `own_link_customer_v1` | Utility | `{{1}}: new customer through your own link: {{2}} ({{3}}), {{4}}, trial of {{5}} meals. They are your own customer, with no platform commission. They are in Customers in the app.` | kitchen, customer, area, plan, trial meals (D-190: a customer who started through the kitchen's own link or poster; sent instead of `new_platform_customer_v1`) |
| `referral_customer_v1` | Utility | `{{1}}: {{2}} ({{3}}) joined with the invite of {{4}}: {{5}}, trial of {{6}} meals from {{7}}. Please call them to confirm.` | kitchen, new customer, area, referrer, plan, trial meals, start date (D-147) |
| `referral_existing_v1` | Utility | `{{1}}: {{2}} used the invite of {{3}} to ask for {{4}} from {{5}}. This number is already in your customers as {{6}}, so nothing was added. Please call them.` | kitchen, name typed, referrer, plan, start date, existing customer (D-155) |
| `inbox_alert_v1` | Utility | `{{1}}: {{2}} needs a reply in your inbox ({{3}}).` | kitchen, customer, reason |
| `weather_alert_v1` | Utility | `{{1}}: {{2}} expected during {{3}} delivery on {{4}} ({{5}}). Plan riders and packing accordingly.` | kitchen, kind, lunch/dinner, date, detail ("rain up to 12 mm/h, up to 41°C") |
| `late_delivery_v1` | Utility | `{{1}}: {{2}} stop(s) on {{3}} ({{4}}) are still not delivered {{5}} minutes after the meals were packed.` | kitchen, pending stops, route, rider, minutes |
| `transfer_failed_v1` | Utility | `{{1}}: the transfer of {{2}} for an online payment on {{3}} to your bank account failed ({{4}}). Our team is looking into it.` | kitchen, amount, payment date, Razorpay's reason |
| `customer_switched_out_v1` | Utility | `{{1}}: {{2}} is moving to another kitchen from {{3}}. Their subscription ends before that date and unused meals are refunded automatically.` | kitchen, customer, date |

## Authentication template (login)

Not sent through the outbox: the `auth-send-sms` hook sends it through Twilio's Content API (its Content SID goes in `TWILIO_WHATSAPP_CONTENT_SID`). Meta fixes the wording of authentication templates; only the code is a variable.

| Name | Category | Body (English) | Parameters | Buttons |
|---|---|---|---|---|
| `tiffin_login_code` | Authentication | `{{1}} is your verification code. For your security, do not share this code.` | 6-digit code | `Copy code` (one-tap copy); set a 10-minute expiry |

## P5 routing to payers

When an eater has a payer (P5, D-097), the database rewrites low-balance, dues, receipt and refund messages for the eater into the `*_payer_v1` templates above, addressed to the payer. The payer's own opt-in and 24-hour window apply. `owner_summary_v1` is unchanged; its payload now also carries `at_risk_customers` for the app.

## Opt-in rules the code enforces

- **Templates go only to customers who opted in** (`customers.whatsapp_opt_in`). The bot asks once, on the customer's first message. Vendors can also share an invite link that opens a chat with the platform number.
- **Opting out:** a customer who replies **STOP** (or "stop updates", "unsubscribe") is opted out at once, even while the kitchen is handling the chat; **UPDATES** opts back in. "Stop my tiffin" is a cancellation request and goes to the kitchen.
- **Replies inside the 24-hour window are normal messages.** They need no opt-in, because the customer wrote first.
- **The one exception (wave 3, D-183):** `lead_confirm_v1` goes out without WhatsApp opt-in, because the person just asked for it on our website by typing their number and agreeing to be contacted about the enquiry. Nothing else is in `CUSTOMER_TEMPLATES_WITHOUT_OPT_IN` (`_shared/templates.ts`).
- **Announcements:** only to opted-in customers, and limited per kitchen per month (`kitchen_settings.broadcast_cap_monthly`, default 4, set by the platform).
