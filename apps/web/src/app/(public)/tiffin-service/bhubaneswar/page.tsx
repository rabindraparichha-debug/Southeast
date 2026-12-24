import type { Metadata } from 'next';
import Link from 'next/link';
import { formatPaise, mealsLabel, monthlyEstimatePaise, priceRangeLabel } from '@tiffin/core';
import { createClient } from '@/lib/supabase/server';
import { getFlags, requireFlag } from '@/lib/flags';
import type { DirectoryKitchen } from '@/lib/public';
import { CITY, CITY_PATH, MIN_KITCHENS_FOR_PRICE_GUIDE, PRICE_PATH, SITE_NAME, SITE_URL, absoluteUrl, areaPath, getOverview, pageMeta,
  type MarketplaceOverview } from '@/lib/site';
import { DIET_LABEL } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { KitchenCard } from '@/components/kitchen-card';
import { SeoCta } from '@/components/seo-cta';

// City landing page (G1, D-189): every area with kitchens, the best-rated kitchens, live prices, FAQ.

function cheapest(o: MarketplaceOverview | null) {
  const prices = o?.prices ?? [];
  return prices.length ? Math.min(...prices.map((p) => p.min_paise)) : null;
}

export async function generateMetadata(): Promise<Metadata> {
  const o = (await getFlags()).marketplace ? await getOverview() : null;
  const from = cheapest(o);
  return pageMeta({
    title: `Tiffin service in ${CITY.name}: monthly plans, prices and reviews · ${SITE_NAME}`,
    description: `Compare ${o?.kitchens ? `${o.kitchens} ` : ''}FSSAI-registered home kitchens across ${CITY.name}${from ? `, from ${formatPaise(from)} a meal` : ''}. `
      + 'Veg and non-veg lunch and dinner, this week’s menus, reviews from real customers. Try a few meals first.',
    path: CITY_PATH,
  });
}

/** Best first: rated kitchens by rating and number of reviews, then the rest by name. */
function featured(list: DirectoryKitchen[]) {
  return [...list].sort((a, b) => (b.reviews > 0 ? 1 : 0) - (a.reviews > 0 ? 1 : 0)
    || (b.rating ?? 0) - (a.rating ?? 0) || b.reviews - a.reviews || a.name.localeCompare(b.name)).slice(0, 6);
}

export default async function CityPage() {
  const flags = await requireFlag('marketplace'); // Phase 2/3 (D-180)
  const supabase = await createClient();
  const [o, { data: list }] = await Promise.all([getOverview(), supabase.rpc('kitchen_directory', {})]);
  const kitchens = featured((Array.isArray(list) ? list : []) as unknown as DirectoryKitchen[]);
  const served = (o?.areas ?? []).filter((a) => a.kitchens > 0).sort((a, b) => b.kitchens - a.kitchens || a.name.localeCompare(b.name));
  const waiting = (o?.areas ?? []).filter((a) => a.kitchens === 0).sort((a, b) => a.name.localeCompare(b.name));
  const vegLunch = o?.prices.find((p) => p.diet === 'veg' && p.meals === 'lunch');
  const from = cheapest(o);
  const topPrices = [...(o?.prices ?? [])].sort((a, b) => b.kitchens - a.kitchens).slice(0, 4);

  const faq: { q: string; a: string }[] = [
    ...(vegLunch ? [{
      q: `How much does a tiffin cost in ${CITY.name}?`,
      a: `On ${SITE_NAME} a veg lunch costs ${priceRangeLabel(vegLunch.min_paise, vegLunch.max_paise)} a meal (${formatPaise(vegLunch.median_paise)} in the middle), `
        + `about ${formatPaise(monthlyEstimatePaise(vegLunch.median_paise, 6))} a month for lunch six days a week. You pay per meal, so days you skip are not charged.`,
    }] : []),
    { q: 'Are the kitchens registered?', a: 'Every listed kitchen has an FSSAI registration number, shown on its page, and our team checks the certificate before it is listed.' },
    { q: 'Can I try a kitchen before paying for a month?', a: 'Yes. Every kitchen offers a short paid trial, usually 2 meals. After the trial you pick a plan, or try another kitchen.' },
    { q: 'Who do I pay?', a: 'You pay the kitchen directly. We never hold your money.' },
    ...(served.length ? [{ q: `Which areas of ${CITY.name} do you cover?`, a: `Kitchens deliver to ${served.map((a) => a.name).join(', ')}. More areas are being added.` }] : []),
    { q: 'Are the reviews real?', a: 'Only customers who have received meals from a kitchen can review it.' },
  ];

  return (
    <article className="space-y-8">
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/` },
        { '@context': 'https://schema.org', '@type': 'ItemList', name: `Tiffin services in ${CITY.name}`,
          itemListElement: kitchens.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/k/${k.slug}`), name: k.name })) },
        { '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      ]} />

      <header className="space-y-3">
        <h1 className="text-3xl font-semibold text-ink-900">Tiffin service in {CITY.name}</h1>
        <p className="max-w-2xl text-ink-700">
          Home-style lunch and dinner from FSSAI-registered kitchens near you. Compare prices, this week’s menus and reviews from
          real customers, try a few meals, then pay the kitchen directly.
        </p>
        {o && o.kitchens > 0 && (
          <p className="flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-800 ring-1 ring-brand-100">{o.kitchens} kitchen{o.kitchens === 1 ? '' : 's'}</span>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-800 ring-1 ring-brand-100">{served.length} area{served.length === 1 ? '' : 's'}</span>
            {from != null && <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-800 ring-1 ring-brand-100">from {formatPaise(from)} a meal</span>}
          </p>
        )}
        <SeoCta campaign="seo-city" whatsapp={flags.customer_whatsapp} />
      </header>

      {kitchens.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-semibold">Kitchens in {CITY.name}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kitchens.map((k) => <li key={k.slug}><KitchenCard k={k} /></li>)}
          </ul>
          <p className="mt-3 text-sm"><Link href="/kitchens" className="font-medium text-brand-700 underline">See every kitchen</Link></p>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xl font-semibold">Tiffin service by area</h2>
        {served.length > 0 && (
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {served.map((a) => (
              <li key={a.name}>
                <Link href={areaPath(a.name)} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-ink-100 hover:ring-brand-300">
                  <span className="font-medium text-ink-900">Tiffin in {a.name}</span>
                  <span className="text-sm text-ink-500">
                    {a.kitchens} kitchen{a.kitchens === 1 ? '' : 's'}{a.from_price_paise != null ? ` · from ${formatPaise(a.from_price_paise)}` : ''}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {waiting.length > 0 && (
          <p className="mt-3 text-sm text-ink-700">
            Coming soon: {waiting.map((a, i) => (
              <span key={a.name}>{i > 0 && ', '}<Link href={areaPath(a.name)} className="underline hover:text-brand-700">{a.name}</Link></span>
            ))}. Leave your details and we’ll tell you when a kitchen starts delivering there.
          </p>
        )}
      </section>

      {topPrices.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-semibold">What a tiffin costs in {CITY.name}</h2>
          <ul className="divide-y divide-ink-100 rounded-2xl bg-white ring-1 ring-ink-100">
            {topPrices.map((p) => (
              <li key={`${p.diet}-${p.meals}`} className="flex items-center justify-between gap-3 p-4 text-sm">
                <span className="font-medium text-ink-900">{DIET_LABEL[p.diet]} · {mealsLabel(p.meals)}</span>
                <span className="text-right text-ink-700">
                  {priceRangeLabel(p.min_paise, p.max_paise)} a meal
                  <span className="block text-xs text-ink-500">about {formatPaise(monthlyEstimatePaise(p.median_paise, p.median_meals_per_week))} a month</span>
                </span>
              </li>
            ))}
          </ul>
          {(o?.kitchens ?? 0) >= MIN_KITCHENS_FOR_PRICE_GUIDE && (
            <p className="mt-3 text-sm"><Link href={PRICE_PATH} className="font-medium text-brand-700 underline">Full price guide</Link></p>
          )}
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xl font-semibold">How it works</h2>
        <ol className="grid gap-3 text-sm sm:grid-cols-3">
          <li className="rounded-2xl bg-ink-50 p-4"><span className="font-semibold">1. Tell us what you need.</span> Your area, lunch or dinner, veg or non-veg, and a budget.</li>
          <li className="rounded-2xl bg-ink-50 p-4"><span className="font-semibold">2. Pick a kitchen.</span> We show the 2–3 kitchens near you that have space, with prices and reviews.</li>
          <li className="rounded-2xl bg-ink-50 p-4"><span className="font-semibold">3. Try, then subscribe.</span> Pay the kitchen for a short trial, then choose a plan.</li>
        </ol>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Questions</h2>
        <dl className="space-y-3">
          {faq.map((f) => (
            <div key={f.q} className="rounded-2xl bg-white p-4 ring-1 ring-ink-100">
              <dt className="font-medium text-ink-900">{f.q}</dt>
              <dd className="mt-1 text-sm text-ink-700">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-100">
        <h2 className="text-lg font-semibold">Find your tiffin</h2>
        <p className="mb-3 mt-1 text-sm text-ink-700">Tell us your area and meals; we’ll show you the kitchens with space.</p>
        <SeoCta campaign="seo-city" whatsapp={flags.customer_whatsapp} />
      </section>
    </article>
  );
}
