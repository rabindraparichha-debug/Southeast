import type { MetadataRoute } from 'next';
import { createPublicClient } from '@/lib/supabase/public';
import { CITY, CITY_PATH, MIN_KITCHENS_FOR_PRICE_GUIDE, PRICE_PATH, absoluteUrl, areaPath } from '@/lib/site-paths';
import type { MarketplaceOverview } from '@/lib/site';
import type { DirectoryKitchen } from '@/lib/public';

// Public pages for search engines (G1, D-189). Built from live data, refreshed hourly. Only pages
// worth indexing: no areas without kitchens, no price guide for a single kitchen, nothing private.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createPublicClient();
  const { data: flagData } = await supabase.rpc('feature_flags');
  const flags = (flagData ?? {}) as Record<string, boolean>;
  const pages: MetadataRoute.Sitemap = [];

  if (flags.marketplace === true) {
    const [{ data: o }, { data: list }] = await Promise.all([
      supabase.rpc('marketplace_overview'),
      supabase.rpc('kitchen_directory', {}),
    ]);
    const overview = o as unknown as MarketplaceOverview | null;
    const kitchens = (Array.isArray(list) ? list : []) as unknown as DirectoryKitchen[];
    pages.push({ url: absoluteUrl(CITY_PATH), changeFrequency: 'daily', priority: 1 });
    if ((overview?.kitchens ?? 0) >= MIN_KITCHENS_FOR_PRICE_GUIDE) {
      pages.push({ url: absoluteUrl(PRICE_PATH), changeFrequency: 'weekly', priority: 0.8 });
    }
    for (const a of overview?.areas ?? []) {
      if (a.city === CITY.name && a.kitchens > 0) pages.push({ url: absoluteUrl(areaPath(a.name)), changeFrequency: 'daily', priority: 0.9 });
    }
    for (const k of kitchens) pages.push({ url: absoluteUrl(`/k/${k.slug}`), changeFrequency: 'daily', priority: 0.7 });
    pages.push({ url: absoluteUrl('/kitchens'), changeFrequency: 'daily', priority: 0.6 }, { url: absoluteUrl('/find'), priority: 0.6 });
  }
  if (flags.growth === true) pages.push({ url: absoluteUrl('/vendors'), changeFrequency: 'monthly', priority: 0.5 });
  pages.push({ url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.1 }, { url: absoluteUrl('/terms'), changeFrequency: 'yearly', priority: 0.1 });
  return pages;
}
