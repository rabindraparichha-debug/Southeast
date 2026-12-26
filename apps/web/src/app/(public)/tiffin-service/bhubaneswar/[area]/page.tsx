import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { findBySlug, formatPaise, mealsLabel, placeSlug } from '@tiffin/core';
import { createClient } from '@/lib/supabase/server';
import { getFlags, requireFlag } from '@/lib/flags';
import type { DirectoryKitchen } from '@/lib/public';
import { CITY, CITY_PATH, SITE_NAME, SITE_URL, absoluteUrl, areaPath, getOverview, pageMeta, type OverviewArea } from '@/lib/site';
import { DIET_LABEL } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { KitchenCard } from '@/components/kitchen-card';
import { SeoCta } from '@/components/seo-cta';

// One page per area of the city (G1, D-189): the kitchens that deliver there, prices, nearby areas.
// An area no kitchen reaches yet stays reachable (lead form) but is not indexed.

const listJoin = (items: string[], word = 'and') =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${word} ${items[items.length - 1]}`;
const dietText = (a: OverviewArea) => listJoin(a.diets.map((d) => DIET_LABEL[d].toLowerCase()));
const mealsText = (a: OverviewArea) => listJoin(a.meals.map((m) => mealsLabel(m).toLowerCase()), 'or');

async function lookUp(slug: string): Promise<OverviewArea | null> {
  return findBySlug((await getOverview())?.areas ?? [], slug) ?? null;
}

export async function generateMetadata({ params }: PageProps<'/tiffin-service/bhubaneswar/[area]'>): Promise<Metadata> {
  const { area: slug } = await params;
  const a = (await getFlags()).marketplace ? await lookUp(slug) : null;
  if (!a) return { title: `Area not found · ${SITE_NAME}` };
  const where = `${a.name}, ${CITY.name}`;
  const diets = dietText(a);
  return pageMeta({
    title: a.kitchens > 0
      ? `Tiffin service in ${where}: ${a.kitchens} kitchen${a.kitchens === 1 ? '' : 's'}${a.from_price_paise != null ? ` from ${formatPaise(a.from_price_paise)} a meal` : ''} · ${SITE_NAME}`
      : `Tiffin service in ${where} · ${SITE_NAME}`,
    description: a.kitchens > 0
      ? `Home-style ${diets ? `${diets} ` : ''}tiffins delivered in ${a.name}. Compare ${a.kitchens} FSSAI-registered kitchen${a.kitchens === 1 ? '' : 's'}, `
        + 'prices, this week’s menus and reviews from real customers. Try a few meals first.'
      : `Looking for a tiffin in ${a.name}? Tell us what you need and we’ll match you with a kitchen as soon as one delivers there.`,
    path: areaPath(a.name),
    noindex: a.kitchens === 0,
  });
}

export default async function AreaPage({ params }: PageProps<'/tiffin-service/bhubaneswar/[area]'>) {
  const flags = await requireFlag('marketplace'); // Phase 2/3 (D-180)
  const { area: slug } = await params;
  const overview = await getOverview();
  const a = findBySlug(overview?.areas ?? [], slug);
  if (!a) notFound();
  // One address per area (e.g. /KIIT-Square → /kiit-square).
  if (slug !== placeSlug(a.name)) permanentRedirect(areaPath(a.name));

  const supabase = await createClient();
  const { data } = a.kitchens > 0 ? await supabase.rpc('kitchen_directory', { p_area: a.name }) : { data: [] };
  const kitchens = (Array.isArray(data) ? data : []) as unknown as DirectoryKitchen[];
  const byName = new Map((overview?.areas ?? []).map((x) => [x.name, x]));
  const nearby = a.nearby.map((n) => byName.get(n)).filter((x): x is OverviewArea => !!x);
  const nearbyServed = nearby.filter((x) => x.kitchens > 0);
  const campaign = `seo-${placeSlug(a.name)}`;
  const rated = kitchens.filter((k) => k.reviews > 0);

  const hasPlans = a.from_price_paise != null && a.diets.length > 0 && a.meals.length > 0;
  const faq: { q: string; a: string }[] = kitchens.length > 0 ? [
    ...(hasPlans ? [{
      q: `How much does a tiffin cost in ${a.name}?`,
      a: `Plans from kitchens delivering to ${a.name} start at ${formatPaise(a.from_price_paise!)} a meal. `
        + 'You pay per meal, so days you skip are not charged. Each kitchen’s page shows its plans and prices.',
    }] : []),
    {
      q: `Which tiffin services deliver to ${a.name}?`,
      a: `${listJoin(kitchens.slice(0, 5).map((k) => k.name))}${kitchens.length > 5 ? ` and ${kitchens.length - 5} more` : ''} `
        + `deliver${kitchens.length === 1 ? 's' : ''} to ${a.name}.`,
    },
    ...(hasPlans ? [{
      q: `What meals can I get in ${a.name}?`,
      a: `Kitchens here offer ${dietText(a)} meals, for ${mealsText(a)}.`,
    }] : []),
    { q: 'Can I try before I subscribe?', a: 'Yes. Every kitchen offers a short paid trial, usually 2 meals, before you pick a plan.' },
  ] : [];

  return (
    <article className="space-y-8">
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: `Tiffin service in ${CITY.name}`, item: absoluteUrl(CITY_PATH) },
          { '@type': 'ListItem', position: 3, name: a.name, item: absoluteUrl(areaPath(a.name)) },
        ] },
        ...(kitchens.length > 0 ? [{ '@context': 'https://schema.org', '@type': 'ItemList', name: `Tiffin services in ${a.name}, ${CITY.name}`,
          itemListElement: kitchens.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/k/${k.slug}`), name: k.name })) }] : []),
        ...(faq.length > 0 ? [{ '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
      ]} />

      <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
        <Link href={CITY_PATH} className="hover:text-brand-700 hover:underline">Tiffin service in {CITY.name}</Link>
        <span aria-hidden> › </span>
        <span className="text-ink-700">{a.name}</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-semibold text-ink-900">Tiffin service in {a.name}, {CITY.name}</h1>
        {kitchens.length > 0 ? (
          <p className="max-w-2xl text-ink-700">
            {kitchens.length} FSSAI-registered home kitchen{kitchens.length === 1 ? '' : 's'} deliver{kitchens.length === 1 ? 's' : ''} to {a.name}
            {hasPlans ? <>: {dietText(a)} plans from {formatPaise(a.from_price_paise!)} a meal, for {mealsText(a)}.</> : '.'}
            {rated.length > 0 && ' Reviews are from customers who received the meals.'}
          </p>
        ) : (
          <p className="max-w-2xl text-ink-700">
            No kitchen on {SITE_NAME} delivers to {a.name} yet. Tell us what you need: we’ll message you when a kitchen starts
            delivering here{nearbyServed.length > 0 ? ', or you can pick one in a nearby area' : ''}.
          </p>
        )}
        <SeoCta area={a.name} campaign={campaign} whatsapp={flags.customer_whatsapp} />
      </header>

      {kitchens.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-semibold">Kitchens delivering to {a.name}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kitchens.map((k) => <li key={k.slug}><KitchenCard k={k} /></li>)}
          </ul>
        </section>
      )}

      {nearby.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-semibold">Near {a.name}</h2>
          <ul className="flex flex-wrap gap-2">
            {nearby.map((x) => (
              <li key={x.name}>
                <Link href={areaPath(x.name)} className="inline-block rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-ink-200 hover:ring-brand-300">
                  Tiffin in {x.name}{x.kitchens > 0 ? ` · ${x.kitchens} kitchen${x.kitchens === 1 ? '' : 's'}` : ''}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {faq.length > 0 && (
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
      )}

      <p className="text-sm text-ink-700">
        Other areas: <Link href={CITY_PATH} className="font-medium text-brand-700 underline">tiffin service across {CITY.name}</Link>.
      </p>
    </article>
  );
}
