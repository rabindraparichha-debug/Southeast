import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { requireFlag } from '@/lib/flags';
import { firstParam, type DirectoryKitchen } from '@/lib/public';
import { KitchenCard } from '@/components/kitchen-card';
import { CITY_PATH } from '@/lib/site-paths';

export const metadata: Metadata = {
  title: 'Tiffin kitchens in Bhubaneswar · Tiffin Bhubaneswar',
  description: 'FSSAI-registered home kitchens and tiffin services in Bhubaneswar, with plans, prices and verified reviews.',
  // Filtered views (?area=) fold into this page; each area has its own page (G1).
  alternates: { canonical: '/kitchens' },
};

export default async function KitchensPage({ searchParams }: PageProps<'/kitchens'>) {
  await requireFlag('marketplace'); // Phase 2/3 (D-180)
  const area = firstParam((await searchParams).area);
  const supabase = await createClient();
  const [{ data: list }, { data: areas }] = await Promise.all([
    supabase.rpc('kitchen_directory', { p_area: area }),
    supabase.rpc('list_areas'),
  ]);
  const kitchens = (Array.isArray(list) ? list : []) as unknown as DirectoryKitchen[];
  const areaNames = (Array.isArray(areas) ? areas : []) as string[];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Tiffin kitchens in Bhubaneswar</h1>
        <p className="mt-1 text-sm text-ink-500">Every kitchen here is FSSAI registered. Reviews come only from customers who received meals.</p>
      </div>
      <form className="flex flex-wrap items-end gap-2" action="/kitchens">
        <label className="block min-w-48 flex-1 space-y-1 sm:flex-none">
          <span className="text-sm font-medium text-ink-700">Delivers to</span>
          <select name="area" defaultValue={area ?? ''} className="block w-full rounded-lg border-0 px-3 py-2 text-sm ring-1 ring-ink-200">
            <option value="">All areas</option>
            {areaNames.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </label>
        <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium ring-1 ring-ink-200 hover:bg-ink-50">Show</button>
      </form>

      {kitchens.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kitchens.map((k) => (
            <li key={k.slug}>
              <KitchenCard k={k} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl bg-white p-6 text-center text-sm text-ink-700 ring-1 ring-ink-100">
          <p>No listed kitchen delivers to {area ?? 'this area'} yet.</p>
          <Link href={`/find${area ? `?area=${encodeURIComponent(area)}` : ''}`} className="mt-2 inline-block font-medium text-brand-700 underline">
            Leave your details and we’ll WhatsApp you when one does
          </Link>
        </div>
      )}

      <p className="text-sm text-ink-700">
        Prices and kitchens by area: <Link href={CITY_PATH} className="font-medium text-brand-700 underline">tiffin service in Bhubaneswar</Link>.
      </p>
      <p className="text-sm text-ink-700">
        Not sure which to pick? <Link href="/find" className="font-medium text-brand-700 underline">Tell us what you need</Link> and we’ll show you the 2–3 best kitchens with space near you.
      </p>
    </div>
  );
}
