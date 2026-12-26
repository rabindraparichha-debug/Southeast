import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { formatPaise, kitchenSharePath } from '@tiffin/core';
import { createClient } from '@/lib/supabase/server';
import { requireFlag } from '@/lib/flags';
import type { KitchenProfile } from '@/lib/public';
import { absoluteUrl, SITE_NAME } from '@/lib/site-paths';
import { DIET_LABEL } from '@/components/ui';
import { Poster, SITE_HOST } from '@/components/poster';

export const metadata: Metadata = { title: `Kitchen poster · ${SITE_NAME}` };

const listJoin = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

// A kitchen's own poster (G2): for its gate, its society's notice board or its tiffin bags. The QR is
// the kitchen's own link (/k/<slug>?via=own), so leads it brings are tagged as the kitchen's own
// (D-190). Same rule as the kitchen page: listed kitchens only, marketplace on.
export default async function KitchenPoster({ params }: PageProps<'/poster/k/[slug]'>) {
  await requireFlag('marketplace');
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase.rpc('kitchen_profile', { p_slug: slug });
  const k = data as unknown as KitchenProfile | null;
  if (!k) notFound();
  const from = k.plans.length ? Math.min(...k.plans.map((p) => p.price_per_meal_paise)) : null;
  const diets = [...new Set(k.plans.map((p) => p.diet))].map((d) => DIET_LABEL[d].toLowerCase());
  const link = kitchenSharePath(k.slug);
  return (
    <Poster
      qrUrl={absoluteUrl(link)}
      eyebrow={k.area ? `Home-style tiffin in ${k.area}` : 'Home-style tiffin'}
      title={k.name}
      lines={[
        [diets.length ? `${listJoin(diets).replace(/^./, (c) => c.toUpperCase())} lunch and dinner` : 'Lunch and dinner',
          from != null ? `from ${formatPaise(from)} a meal` : null].filter(Boolean).join(', '),
        `Try ${k.trial_meals} meal${k.trial_meals === 1 ? '' : 's'} first.`,
      ]}
      scanLine="Scan for our menu and prices"
      fallback={<>or open <b>{SITE_HOST}/k/{k.slug}</b></>}
      footer={[k.fssai_no ? `FSSAI ${k.fssai_no}` : null, 'You pay the kitchen directly.'].filter(Boolean).join(' · ')}
    />
  );
}
