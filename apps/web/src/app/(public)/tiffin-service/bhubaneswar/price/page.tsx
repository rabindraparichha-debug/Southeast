import type { Metadata } from 'next';
import Link from 'next/link';
import { formatIstMonth, formatPaise, mealsLabel, monthlyEstimatePaise, priceRangeLabel } from '@tiffin/core';
import { getFlags, requireFlag } from '@/lib/flags';
import { CITY, CITY_PATH, MIN_KITCHENS_FOR_PRICE_GUIDE, PRICE_PATH, SITE_NAME, SITE_URL, absoluteUrl, areaPath, getOverview, pageMeta } from '@/lib/site';
import { DIET_LABEL } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { SeoCta } from '@/components/seo-cta';

// Price guide (G1, D-189): what listed kitchens charge, from their live plans. Indexed only once it
// describes several kitchens (MIN_KITCHENS_FOR_PRICE_GUIDE), so one kitchen's prices are not a "guide".

const DIET_ORDER = { veg: 0, nonveg: 1, jain: 2 } as const;
const MEALS_ORDER: Record<string, number> = { lunch: 0, dinner: 1, 'lunch+dinner': 2 };

export async function generateMetadata(): Promise<Metadata> {
  const o = (await getFlags()).marketplace ? await getOverview() : null;
  const month = formatIstMonth(o?.as_of ?? new Date());
  const vegLunch = o?.prices.find((p) => p.diet === 'veg' && p.meals === 'lunch');
  const diets = (Object.keys(DIET_ORDER) as (keyof typeof DIET_ORDER)[]).filter((d) => o?.prices.some((p) => p.diet === d))
    .map((d) => (d === 'jain' ? DIET_LABEL[d] : DIET_LABEL[d].toLowerCase()));
  return pageMeta({
    title: `Tiffin prices in ${CITY.name} (${month}): per meal and per month · ${SITE_NAME}`,
    description: (vegLunch
      ? `A veg lunch tiffin in ${CITY.name} costs ${priceRangeLabel(vegLunch.min_paise, vegLunch.max_paise)} a meal, about `
        + `${formatPaise(monthlyEstimatePaise(vegLunch.median_paise, 6))} a month. `
      : '') + `Live prices from FSSAI-registered home kitchens${diets.length ? ` (${diets.length > 1 ? `${diets.slice(0, -1).join(', ')} and ${diets[diets.length - 1]}` : diets[0]})` : ''}, per meal and per month.`,
    path: PRICE_PATH,
    noindex: (o?.kitchens ?? 0) < MIN_KITCHENS_FOR_PRICE_GUIDE,
  });
}

export default async function PricePage() {
  const flags = await requireFlag('marketplace'); // Phase 2/3 (D-180)
  const o = await getOverview();
  const month = formatIstMonth(o?.as_of ?? new Date());
  const rows = [...(o?.prices ?? [])].sort((a, b) => DIET_ORDER[a.diet] - DIET_ORDER[b.diet]
    || (MEALS_ORDER[a.meals] ?? 9) - (MEALS_ORDER[b.meals] ?? 9) || a.meals.localeCompare(b.meals));
  const cheapestAreas = (o?.areas ?? []).filter((a) => a.kitchens > 0 && a.from_price_paise != null)
    .sort((a, b) => a.from_price_paise! - b.from_price_paise! || b.kitchens - a.kitchens).slice(0, 6);
  const vegLunch = rows.find((p) => p.diet === 'veg' && p.meals === 'lunch');
  const both = rows.find((p) => p.diet === 'veg' && p.meals === 'lunch+dinner') ?? rows.find((p) => p.meals === 'lunch+dinner');

  const faq: { q: string; a: string }[] = [
    ...(vegLunch ? [{
      q: `What does a veg lunch tiffin cost in ${CITY.name}?`,
      a: `${priceRangeLabel(vegLunch.min_paise, vegLunch.max_paise)} a meal on ${SITE_NAME} (${formatPaise(vegLunch.median_paise)} in the middle). `
        + `Lunch six days a week comes to about ${formatPaise(monthlyEstimatePaise(vegLunch.median_paise, 6))} a month.`,
    }] : []),
    ...(both ? [{
      q: 'And lunch and dinner?',
      a: `${DIET_LABEL[both.diet]} lunch + dinner plans cost ${priceRangeLabel(both.min_paise, both.max_paise)} a meal, `
        + `about ${formatPaise(monthlyEstimatePaise(both.median_paise, both.median_meals_per_week))} a month.`,
    }] : []),
    { q: 'Do I pay for days I skip?', a: 'No. Kitchens charge per meal delivered. Skip a day before the cutoff and it is not charged.' },
    { q: 'How is the monthly price worked out?', a: 'The middle price per meal × the usual number of meals a week for that kind of plan × 52 weeks ÷ 12 months, rounded to the rupee.' },
  ];

  return (
    <article className="space-y-8">
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: `Tiffin service in ${CITY.name}`, item: absoluteUrl(CITY_PATH) },
          { '@type': 'ListItem', position: 3, name: 'Prices', item: absoluteUrl(PRICE_PATH) },
        ] },
        { '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      ]} />

      <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
        <Link href={CITY_PATH} className="hover:text-brand-700 hover:underline">Tiffin service in {CITY.name}</Link>
        <span aria-hidden> › </span>
        <span className="text-ink-700">Prices</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-semibold text-ink-900">Tiffin prices in {CITY.name}, {month}</h1>
        <p className="max-w-2xl text-ink-700">
          What {o?.kitchens ?? 0} FSSAI-registered home kitchen{o?.kitchens === 1 ? '' : 's'} on {SITE_NAME} charge today, taken from their
          live plans. Prices are per meal; the monthly figure is an estimate for a usual week.
        </p>
      </header>

      {rows.length > 0 ? (
        <section className="overflow-x-auto rounded-2xl bg-white ring-1 ring-ink-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink-50 text-ink-700">
              <tr>
                <th scope="col" className="p-3 font-medium">Plan</th>
                <th scope="col" className="p-3 font-medium">Per meal</th>
                <th scope="col" className="p-3 font-medium">Middle price</th>
                <th scope="col" className="p-3 font-medium">About a month</th>
                <th scope="col" className="p-3 font-medium">Kitchens</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {rows.map((p) => (
                <tr key={`${p.diet}-${p.meals}`}>
                  <th scope="row" className="p-3 font-medium text-ink-900">{DIET_LABEL[p.diet]} · {mealsLabel(p.meals)}</th>
                  <td className="p-3">{priceRangeLabel(p.min_paise, p.max_paise)}</td>
                  <td className="p-3">{formatPaise(p.median_paise)}</td>
                  <td className="p-3">
                    {formatPaise(monthlyEstimatePaise(p.median_paise, p.median_meals_per_week))}
                    <span className="block text-xs text-ink-500">{p.median_meals_per_week} meals a week</span>
                  </td>
                  <td className="p-3">{p.kitchens}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <p className="text-ink-700">No kitchen has published its prices yet.</p>
      )}

      {cheapestAreas.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-semibold">Lowest prices by area</h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {cheapestAreas.map((a) => (
              <li key={a.name}>
                <Link href={areaPath(a.name)} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-ink-100 hover:ring-brand-300">
                  <span className="font-medium text-ink-900">{a.name}</span>
                  <span className="text-sm text-ink-500">from {formatPaise(a.from_price_paise!)} a meal</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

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
        <h2 className="text-lg font-semibold">Find a tiffin in your budget</h2>
        <p className="mb-3 mt-1 text-sm text-ink-700">Tell us your area, meals and budget; we’ll show you the kitchens with space.</p>
        <SeoCta campaign="seo-price" whatsapp={flags.customer_whatsapp} />
      </section>
    </article>
  );
}
