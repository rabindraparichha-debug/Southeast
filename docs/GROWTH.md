# Getting customers: growth plan

Written 2026-12-24. Research links are at the end. Decisions for the owner are D-189 – D-192 in
`docs/DECISIONS.md`; milestones G1 – G5 are in `docs/PLAN.md`.

## 1. Where we stand

The customer side is built (M7, P5, P6), but nobody can reach it yet:

| Built | Not live yet |
|---|---|
| Website lead form `/find`, kitchen directory `/kitchens`, kitchen pages `/k/<slug>` | The web app is not hosted anywhere |
| WhatsApp lead bot ("Hi TIFFIN"), Google Ads / Justdial / Sulekha intake | WhatsApp number and Edge Functions not deployed on the demo project |
| Matching (`private.match_kitchens`), paid trial, day-2 offer, renewals | Phase flags `marketplace`, `customer_whatsapp`, `growth` are off |
| Referrals, verified reviews, commission (rate 0) | One demo kitchen; matching needs several per area |
| Admin lead console, funnel, demand gaps, vendor applications | SEO pages (area pages, sitemap, structured data): **built in G1**, shown once `marketplace` is on |

So the order is: SEO pages (G1, code), then go live (G5: hosting, functions, WhatsApp, flags),
and in parallel sign up the first 5–10 kitchens. A marketplace with no kitchens near the customer
only fills the waitlist.

## 2. Market and competitors (December 2026)

**Who shows up when someone searches "tiffin service in Bhubaneswar":**

| Who | What they offer | What it means for us |
|---|---|---|
| **Justdial, Sulekha, Grotal** (directories) | Own most of the first page, including per-area pages ("Tiffin services in Patia", "for students", "veg"). Phone numbers and star ratings; no prices, menus or booking. Vendors pay them for leads. | Our pages can beat them on usefulness: live prices, this week's menu, verified reviews, a trial in two taps. Keep listing the platform there too: Justdial and Sulekha leads already flow into our lead console (`docs/LEAD_SOURCES.md`). |
| **Independent kitchens with simple sites**: Mother's Kitchen Odisha (Nayapalli: ₹2,400 for 30 lunches, corporate ₹1,950 for 22 weekday lunches), Toss Ka Dabba (₹2,300 for 30 days), Hygienic Tiffin (Jagamara, WhatsApp orders), B2D Food Services (about ₹4,000 a month lunch + dinner near ITER), Odisha Kitchen | One page each, ranking because almost nobody else tries | Price benchmark: about **₹65–90 a meal**. Local SEO is weakly contested, so 30 real area pages can rank. These kitchens are also our best vendor recruits. |
| **Around KIIT and Patia** (Justdial, Zomato): Go-laa, Ultimate Canteen, Maa Mangala Tiffin Shop, Homely Khana (CSP), Maa's Magic Meals, VTR Tiffins, Tiffin Story, Mo Dabba, Sai Tiffin Service | Dense student demand, many small kitchens | The first cluster to recruit and to target. |
| **Salade** (Bhubaneswar and Cuttack) | Salad and bowl subscriptions, also on Swiggy and Zomato | A premium niche, not daily dal-bhat. |
| **Swiggy and Zomato** | Zomato's home-style meals (Everyday) closed in May 2025; Zomato's meal subscriptions run only in Delhi, Mumbai and Bengaluru; Swiggy Daily came back in Bengaluru only | No big app sells monthly home-style tiffin in Bhubaneswar. Single orders from tiffin centres are on Swiggy at 25–30% commission. |
| **National tiffin platforms**: HomeFoodi (says 78+ cities), Tiffinshala, TiffinKhana, Hometiffinz, Nomio (from ₹2,199 a month), Tiffyy and Chatori (Pune; Chatori takes 2% and customers pay the kitchen by UPI), MealMitra (software for kitchens), Tiffit | Thin or no presence in Bhubaneswar in the search results | Chatori's model (small fee, pay the kitchen directly) is closest to ours. Our edge: the kitchen runs its whole business free on our software, and we are local and WhatsApp-first. |
| **ONDC** (open network; buyers order through Paytm, Magicpin and others) | Food orders through seller apps at a small commission (sources say 0–5%) | A later channel for trial meals, not for monthly plans. |

## 3. Who buys, and where to find them

| Segment | Where | What they want | Best channel |
|---|---|---|---|
| Students | KIIT (Patia, KIIT Square), SOA / ITER (Jagamara), Utkal University (Vani Vihar) | Cheap, regular, veg/non-veg, monthly | Instagram reels, hostel and PG posters with a WhatsApp QR code, student groups, Google "tiffin near KIIT" |
| Office workers | Infocity, Patia, Chandrasekharpur | Weekday lunch at the desk, on time | Google search ads, office admin/HR tie-ups (corporate plan), WhatsApp QR in office canteens |
| Bachelors and couples in flats and PGs | Saheed Nagar, Nayapalli, Jaydev Vihar, CSP | Dinner, or lunch + dinner, home taste | Google "tiffin service near me", Google Maps, housing-society WhatsApp groups |
| Patients' attendants | Near KIMS (Patia), SUM Hospital (Kalinga Nagar), Kalinga Hospital (Nandankanan Road), AIIMS (Sijua) | Clean food daily for 1–3 weeks, low-oil options | Posters at hospital help desks, Google "food delivery near <hospital>" |
| Elderly people and families | Old Town, Unit areas, Saheed Nagar | Simple daily meals, a reliable kitchen | Referrals from customers, RWA groups, local newspapers |

## 4. Channels, cheapest and fastest first

### A. Google search (SEO): free and compounding (G1)

1. **Area pages** `/tiffin-service/bhubaneswar/<area>` for the 31 areas we already know. Each shows the
   kitchens that deliver there, live prices, diets, a cost estimate, nearby areas and a FAQ. An area is
   indexed only once at least one kitchen delivers there, so Google never sees empty doorway pages.
2. **City page** `/tiffin-service/bhubaneswar` and a **price guide** `/tiffin-service/bhubaneswar/price`
   ("tiffin price in Bhubaneswar", worked out from live plans, so it stays current; indexed once 3 or
   more kitchens are listed).
3. **Kitchen pages** get structured data (FoodEstablishment: area served, price range, offers, ratings),
   proper titles and share previews.
4. **Review stars in Google:** Google does not show stars for reviews a business puts on its own site
   ("self-serving", since 2019), but a third-party marketplace like ours can show them. Our reviews come
   only from customers who received meals, which is what Google wants.
5. **Sitemap and robots** so Google and Bing find every page; then verify the site in Google Search
   Console and Bing Webmaster Tools and submit the sitemap (G5).

**Keywords to page:**

| People search | Page |
|---|---|
| tiffin service in bhubaneswar, home food delivery bhubaneswar, monthly tiffin bhubaneswar | City page |
| tiffin service in patia / near kiit / in infocity / in csp / in saheed nagar … | Area page (the lead form also understands spellings such as "sahid nagar" and "csp") |
| tiffin price bhubaneswar, monthly tiffin cost | Price guide |
| veg tiffin bhubaneswar, non veg tiffin, odia thali tiffin | City page sections now; separate pages once there are 5+ kitchens per diet |
| <kitchen name> | Kitchen page |

**After G1:** short guides that answer real questions ("Tiffin near KIIT: what to check before you
pay", "Food for patients' attendants near SUM Hospital"), Odia and Hindi versions once the
translations are reviewed, and photos of real meals on every kitchen page.

**Links and mentions** (they move rankings and also feed AI answers in ChatGPT, Gemini and
Perplexity, which quote directories, Reddit and local news):
- the platform's own listings on Justdial, Sulekha and Grotal;
- a story for local media (Bhubaneswar Buzz, OdishaBytes): "free software for home kitchens";
- answers on Quora and Reddit (r/bhubaneswar), and student community pages;
- each kitchen's page linked from its own Google, Instagram and WhatsApp profiles.

### B. Google Maps (Google Business Profile)

- One profile for the platform (service-area business, Bhubaneswar).
- Help every kitchen create and verify its own profile; only the owner can verify it. Its website
  link points at the kitchen's page on our site.
- Ask happy customers for a Google review in the month-2 message. Built in G2: owners save their
  Google review link (Share your kitchen), then "Ask for a Google review" on a customer's page
  opens their own WhatsApp with the link.

### C. WhatsApp: the cheapest offline-to-online path

- **QR posters** with "Hi TIFFIN <code>" for hostels, PGs, office canteens and hospital help desks.
  The code tells us which poster worked. Codes starting `web-`, `ig-`, `gads-` and `jd-` set the
  lead source; anything else counts as WhatsApp. Built in G2: the app's Platform team → Posters
  makes the QR and a printable A4 poster; the QR's short link `/p/<code>` goes to WhatsApp, or to
  the website form while WhatsApp is off (D-193).
- **Referrals:** both sides get a free meal (built, `extras` flag).
- **Kitchens' own status updates** with their page link.

### D. Directories as lead sources (built)

Justdial (lead push or enquiry email) and Sulekha (email or CSV) go straight into the lead console.
Setup steps: `docs/LEAD_SOURCES.md`.

### E. Paid ads (only once 3+ kitchens serve an area)

- **Google search ads** on "tiffin service near me" around Patia, KIIT and Infocity, with lead forms
  and offline conversions (built).
- **Instagram and Facebook** click-to-WhatsApp ads with campaign codes.
- Start at ₹300–500 a day per area. Stop any campaign whose cost per paying customer is more than
  the commission from that customer's first two months.

### F. Partnerships

- PG and hostel owners: a listing of their PG's nearby kitchens, QR posters.
- Office admins: a weekday corporate lunch plan.
- Hospital help desks: a printed list with the QR code.
- College clubs and fests: stalls with trial meals.
- Resident welfare associations: a post in their WhatsApp group.

We never hold customer money, so partner rewards are meal credits or free listings, never cash
through us.

## 5. Kitchens first

- Matching offers 2–3 kitchens. Start with three clusters: **Patia / KIIT / Infocity**,
  **Chandrasekharpur / Damana / Sailashree Vihar**, **Saheed Nagar / Nayapalli / Jaydev Vihar**.
- Recruit from the kitchens named in section 2. The pitch: free software for customers, payments and
  riders; extra customers from the platform; no commission ever on the kitchen's own customers.
- "Demand gaps" (Admin → Funnel) shows where waitlisted customers are, so recruiting follows demand.
- **Fair attribution (D-190, decided 2026-12-24):** a customer who arrives through the kitchen's own
  link or poster (its Google profile, Instagram or WhatsApp) and starts a trial with it is the kitchen's
  own customer, not platform-sourced: no commission on them, and the platform never moves them to
  another kitchen. The own link shows only that kitchen whenever it can take the order. Kitchens can
  share their pages without paying for customers they brought themselves, and a kitchen that wants no
  platform customers at all can still take trial bookings through its own link.

## 6. What to measure

The funnel page already shows leads, trials, plans and renewals per source and campaign. Watch:
- **cost per paying customer** per channel (ads, posters, SEO);
- **trial → plan** rate per kitchen, which shows kitchen quality;
- **month-2 renewal**, the real proof;
- **waitlisted leads per area**, which says where to recruit.

Starting targets for the first 90 days (assumptions to adjust): 10 live kitchens in 3 clusters,
300 leads, a third of them paying for a trial, half of those trials buying a plan.

## 7. Apps

| App | Who | Status |
|---|---|---|
| Tiffin OS (vendor) | Kitchen owners, managers, staff | Live on TestFlight; rider mode inside it |
| Rider app | Delivery riders | **G3**: a separate store app built from the same code, rider screens only |
| Customer app | Customers | **G4**: find a kitchen, start a trial, skip and pause, pay, balance, reviews, referrals |
| Sales and marketing on mobile | The platform team (and owners for their own marketing) | **G2, built**: lead console, funnel, vendor applications, campaign QR codes and posters in the vendor app; owners' Share screen and review requests |

Customers keep the website and WhatsApp too: most will never install an app, so the app is for
regulars, not for first contact.

## Sources

- Justdial, Bhubaneswar tiffin categories: https://www.justdial.com/Bhubaneshwar/Tiffin-Services-in-Bhubaneswar/nct-10481155 , https://www.justdial.com/Bhubaneshwar/Tiffin-Services-For-Students/nct-12089888 , https://www.justdial.com/Bhubaneshwar/Tiffin-Services-in-Patia/nct-10481155
- Sulekha: https://www.sulekha.com/packed-tiffin-lunch-dinner-catering/bhubaneswar
- Grotal: https://www.grotal.com/Bhubaneswar/Home-Tiffin-Services-C187/
- Mother's Kitchen Odisha: https://www.motherskitchenodisha.in/
- Hygienic Tiffin Service: https://sites.google.com/view/hygienic-tiffin-service/home
- B2D Food Services: https://www.odisha360.com/directory/page/b2d-food-services
- Tiffin directory page with price ranges: https://cloudkitchenadda.com/tiffin-service-in/bhubaneswar
- Maa Mangala Tiffin Shop on Zomato: https://www.zomato.com/bhubaneswar/maa-mangala-tiffin-shop-patia-bhubaneshwar
- Salade: https://www.salade.fit/
- Zomato meal subscriptions: https://www.afaqs.com/news/brands/zomato-launches-multi-day-healthy-meal-subscription-plans-11884497
- Swiggy Daily relaunch: https://inc42.com/buzz/swiggy-restarts-daily-home-cooked-meal-deliveries-in-bengaluru/
- National platforms: https://homefoodi.com/ , https://tiffinshala.in/en , https://www.tiffinkhana.com/ , https://hometiffinz.com/ , https://nomio.in/plans , https://chatori.app/ , https://play.google.com/store/apps/details?id=com.mealmitra.app , https://play.google.com/store/apps/details?id=com.tiffyy.www.twa , https://tummyandmummy.com/blog/best-homemade-food-platforms-india-2026
- ONDC food: https://ondc.org/pages/food-and-beverages.html , https://www.shiprocket.in/blog/top-ondc-apps-in-india/
- Google on self-serving reviews: https://developers.google.com/search/blog/2019/09/making-review-rich-results-more-helpful

All of these are vendor pages, listings or news reports read on 2026-12-24; prices and coverage
change, so check before quoting them to anyone.
