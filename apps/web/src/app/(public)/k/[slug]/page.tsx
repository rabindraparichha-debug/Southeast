import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { findBySlug, formatPaise, formatServiceDate, isoDow, ownCampaign, priceRangeLabel, WEEKDAYS } from '@tiffin/core';
import { createClient } from '@/lib/supabase/server';
import { getFlags, requireFlag } from '@/lib/flags';
import { firstParam, photoUrl, ratingLabel, type KitchenProfile } from '@/lib/public';
import { CITY, CITY_PATH, SITE_NAME, SITE_URL, absoluteUrl, areaPath, getOverview, pageMeta } from '@/lib/site';
import { DIET_LABEL } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';

const getProfile = cache(async (slug: string): Promise<KitchenProfile | null> => {
  const supabase = await createClient();
  const { data } = await supabase.rpc('kitchen_profile', { p_slug: slug });
  return (data as unknown as KitchenProfile | null) ?? null;
});

export async function generateMetadata({ params }: PageProps<'/k/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const k = (await getFlags()).marketplace ? await getProfile(slug) : null;
  if (!k) return { title: `Kitchen not found · ${SITE_NAME}` };
  const from = k.plans.length ? Math.min(...k.plans.map((p) => p.price_per_meal_paise)) : null;
  return pageMeta({
    title: `${k.name}${k.area ? `, ${k.area}` : ''}: tiffin service in ${k.city ?? CITY.name} · ${SITE_NAME}`,
    description: k.description?.replace(/\s+/g, ' ').trim().slice(0, 160)
      || `Home-style tiffin service in ${k.area ?? k.city ?? CITY.name}${from != null ? ` from ${formatPaise(from)} a meal` : ''}. FSSAI registered. Try ${k.trial_meals} meals first.`,
    path: `/k/${k.slug}`,
    image: k.photo_paths[0] ? photoUrl(k.photo_paths[0]) : null,
  });
}

const SLOT = { lunch: 'Lunch', dinner: 'Dinner' } as const;
function days(iso: number[]) {
  if (iso.length === 7) return 'Every day';
  const on = WEEKDAYS.filter((d) => iso.includes(d.iso));
  const contiguous = on.length > 2 && on.every((d, i) => i === 0 || d.iso === on[i - 1]!.iso + 1);
  return contiguous ? `${on[0]!.short}–${on[on.length - 1]!.short}` : on.map((d) => d.short).join(', ');
}

/**
 * schema.org data for search engines (G1): the kitchen as a FoodEstablishment with its plans as
 * offers. No street address or map position (the kitchen is often a home): area, city, state only.
 * Ratings only once there are reviews; they come from customers who received meals (D-189).
 */
function kitchenJsonLd(k: KitchenProfile, areaUrl: string | null) {
  const url = absoluteUrl(`/k/${k.slug}`);
  const prices = k.plans.map((p) => p.price_per_meal_paise);
  const city = k.city ?? CITY.name;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FoodEstablishment',
      '@id': `${url}#kitchen`,
      name: k.name,
      url,
      ...(k.description ? { description: k.description } : {}),
      ...(k.photo_paths.length ? { image: k.photo_paths.map(photoUrl) } : {}),
      address: { '@type': 'PostalAddress', addressLocality: city, addressRegion: CITY.region, addressCountry: 'IN' },
      areaServed: k.area ? `${k.area}, ${city}` : city,
      ...(k.cuisine_tags.length ? { servesCuisine: k.cuisine_tags } : {}),
      ...(prices.length ? { priceRange: `${priceRangeLabel(Math.min(...prices), Math.max(...prices))} per meal` } : {}),
      currenciesAccepted: 'INR',
      ...(k.fssai_no ? { identifier: { '@type': 'PropertyValue', propertyID: 'FSSAI', value: k.fssai_no } } : {}),
      ...(k.plans.length ? {
        makesOffer: k.plans.map((p) => ({
          '@type': 'Offer',
          name: p.name,
          description: `${DIET_LABEL[p.diet]} · ${p.slots.map((s) => SLOT[s]).join(' + ')} · ${days(p.days_of_week)}`,
          price: (p.price_per_meal_paise / 100).toFixed(2),
          priceCurrency: 'INR',
          priceSpecification: { '@type': 'UnitPriceSpecification', price: (p.price_per_meal_paise / 100).toFixed(2), priceCurrency: 'INR', unitText: 'meal' },
          availability: k.accepting ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
        })),
      } : {}),
      ...(k.rating?.avg != null && k.rating.reviews > 0 ? {
        aggregateRating: { '@type': 'AggregateRating', ratingValue: Math.round(Number(k.rating.avg) * 10) / 10, reviewCount: k.rating.reviews, bestRating: 5, worstRating: 1 },
        review: k.reviews.slice(0, 5).map((r) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.name },
          datePublished: r.date.slice(0, 10),
          reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
          ...(r.comment ? { reviewBody: r.comment } : {}),
        })),
      } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: `Tiffin service in ${CITY.name}`, item: absoluteUrl(CITY_PATH) },
        ...(areaUrl && k.area ? [{ '@type': 'ListItem', position: 3, name: k.area, item: areaUrl }] : []),
        { '@type': 'ListItem', position: areaUrl ? 4 : 3, name: k.name, item: url },
      ],
    },
  ];
}

// Public kitchen page (active kitchens only).
export default async function KitchenPage({ params, searchParams }: PageProps<'/k/[slug]'>) {
  await requireFlag('marketplace'); // Phase 2/3 (D-180)
  const { slug } = await params;
  const k = await getProfile(slug);
  if (!k) notFound();
  const offDays = WEEKDAYS.filter((d) => (k.weekly_off ?? []).includes(d.iso)).map((d) => d.long);
  const menu = k.menu.filter((m) => m.dishes?.length && !(k.weekly_off ?? []).includes(isoDow(m.date)));
  // The owner's own share link and poster (`?via=own`, G2) send the campaign `own-<slug>`: whoever starts a
  // trial with this kitchen from there is the kitchen's own customer, never the platform's (D-190).
  const own = firstParam((await searchParams).via) === 'own';
  // A kitchen that is not on the marketplace takes bookings through its own link only (D-190).
  const booking = own ? k.booking.own_link : k.booking.platform;
  const cta = `/find?kitchen=${encodeURIComponent(k.slug)}${k.area ? `&area=${encodeURIComponent(k.area)}` : ''}`
    + (own ? `&c=${encodeURIComponent(ownCampaign(k.slug))}` : '');
  // The kitchen's area, when it is one of the city's area pages (internal link and breadcrumb).
  const area = k.area ? findBySlug((await getOverview())?.areas ?? [], k.area) : undefined;
  const areaHref = area && area.kitchens > 0 ? areaPath(area.name) : null;

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <JsonLd data={kitchenJsonLd(k, areaHref ? absoluteUrl(areaHref) : null)} />
      {k.photo_paths.length ? (
        <div className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {k.photo_paths.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- public bucket images, sizes vary
            <img key={p} src={photoUrl(p)} alt={`${k.name} photo ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'}
              className="h-56 w-[85%] shrink-0 snap-center rounded-2xl object-cover sm:h-64 sm:w-[48%]" />
          ))}
        </div>
      ) : (
        <div className="flex h-40 items-center justify-center rounded-2xl bg-brand-50 text-6xl" aria-hidden>🍱</div>
      )}

      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink-900">{k.name}</h1>
        <p className="text-sm text-ink-500">{[k.area, k.city].filter(Boolean).join(', ')} · {ratingLabel(k.rating?.avg, k.rating?.reviews)}</p>
        <p className="inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-1.5 text-sm font-medium text-green-800 ring-1 ring-green-200">
          ✓ FSSAI Reg. No. {k.fssai_no ?? 'pending'}
        </p>
        {k.cuisine_tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {k.cuisine_tags.map((t) => <span key={t} className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs text-ink-700">{t}</span>)}
          </div>
        )}
        {k.description && <p className="whitespace-pre-line text-ink-700">{k.description}</p>}
      </header>

      <div className="rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-100">
        {booking === 'open' ? (
          <>
            <p className="text-sm text-ink-800">Try {k.trial_meals} meals first. Pay the kitchen directly; unused meals are refunded pro-rata.</p>
            <Link href={cta} className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-3 font-medium text-white hover:bg-brand-700 sm:w-auto">
              Start a trial
            </Link>
          </>
        ) : (
          <>
            <p className="text-sm text-ink-800">
              {booking === 'full' ? 'This kitchen is full right now.' : 'This kitchen isn’t taking new customers through this page right now.'}
              {' '}Leave your details and we’ll find you another one nearby.
            </p>
            <Link href={cta} className="mt-3 inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-ink-800 ring-1 ring-ink-200">
              Find a tiffin near me
            </Link>
          </>
        )}
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Plans</h2>
        {k.plans.length ? (
          <ul className="divide-y divide-ink-100 rounded-2xl bg-white ring-1 ring-ink-100">
            {k.plans.map((p) => (
              <li key={p.id} className="flex items-start justify-between gap-3 p-4">
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-sm text-ink-500">
                    {DIET_LABEL[p.diet]} · {p.slots.map((s) => SLOT[s]).join(' + ')} · {days(p.days_of_week)}
                  </div>
                  {p.description && <p className="mt-1 text-sm text-ink-700">{p.description}</p>}
                </div>
                <div className="shrink-0 text-right font-semibold">{formatPaise(p.price_per_meal_paise)}<span className="text-sm font-normal text-ink-500">/meal</span></div>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-ink-500">Plans coming soon.</p>}
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold">This week’s menu</h2>
        {menu.length ? (
          <ul className="space-y-1.5 rounded-2xl bg-white p-4 text-sm ring-1 ring-ink-100">
            {menu.map((m) => (
              <li key={`${m.date}-${m.slot}`}>
                <span className="text-ink-500">{formatServiceDate(m.date)} · {SLOT[m.slot]}:</span> {m.dishes.join(', ')}
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-ink-500">The kitchen hasn’t published this week’s menu yet.</p>}
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Reviews from customers</h2>
        <p className="mb-2 text-xs text-ink-500">Only customers who have received meals from this kitchen can review it.</p>
        {k.reviews.length ? (
          <ul className="space-y-2">
            {k.reviews.map((r, i) => (
              <li key={i} className="rounded-2xl bg-white p-4 text-sm ring-1 ring-ink-100">
                <div className="flex justify-between">
                  <span className="text-amber-600" aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}<span className="text-ink-200">{'★'.repeat(5 - r.rating)}</span></span>
                  <span className="text-xs text-ink-500">{r.name} · {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                {r.comment && <p className="mt-1 text-ink-700">{r.comment}</p>}
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-ink-500">No reviews yet. This kitchen is new on the platform.</p>}
      </section>

      <section className="text-sm text-ink-700">
        <h2 className="mb-2 text-lg font-semibold text-ink-900">Service area</h2>
        <p>Delivers within {Number(k.service_radius_km)} km of {k.area ?? 'the kitchen'}.</p>
        {offDays.length > 0 && <p>Closed on {offDays.join(', ')}.</p>}
        <p className="mt-2">
          {areaHref && area ? (
            <><Link href={areaHref} className="font-medium text-brand-700 underline">More tiffin services in {area.name}</Link> · </>
          ) : null}
          <Link href={CITY_PATH} className="font-medium text-brand-700 underline">Tiffin service across {CITY.name}</Link>
        </p>
      </section>
    </article>
  );
}
