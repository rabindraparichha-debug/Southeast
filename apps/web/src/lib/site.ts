// Data for the public SEO pages (G1, D-189): the marketplace overview. Paths and the site URL live
// in site-paths.ts (re-exported here).
import 'server-only';
import { cache } from 'react';
import { createClient } from './supabase/server';
import { CITY } from './site-paths';

export * from './site-paths';

export type OverviewArea = {
  name: string;
  city: string;
  kitchens: number;
  from_price_paise: number | null;
  diets: ('veg' | 'nonveg' | 'jain')[];
  meals: string[];
  nearby: string[];
};

export type OverviewPrice = {
  diet: 'veg' | 'nonveg' | 'jain';
  meals: string;
  kitchens: number;
  plans: number;
  min_paise: number;
  median_paise: number;
  max_paise: number;
  median_meals_per_week: number;
};

export type MarketplaceOverview = { kitchens: number; areas: OverviewArea[]; prices: OverviewPrice[]; as_of: string };

/**
 * public.marketplace_overview(), once per request: listed kitchens per area, nearby areas and the
 * city's prices (aggregates only). Null when the marketplace is off or the call fails.
 */
export const getOverview = cache(async (): Promise<MarketplaceOverview | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('marketplace_overview');
  if (error || !data) return null;
  // Areas are per city; prices cover every listed kitchen (one city so far).
  const o = data as unknown as MarketplaceOverview;
  return { ...o, areas: o.areas.filter((a) => a.city === CITY.name) };
});
