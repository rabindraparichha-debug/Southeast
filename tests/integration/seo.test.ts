// G1 SEO pages (D-189): marketplace_overview over the API, as the website and the sitemap read it.
import { beforeAll, describe, expect, it } from 'vitest';
import { anonClient, enableFlags, loginAs, type Client } from './helpers';

type Area = { name: string; city: string; kitchens: number; from_price_paise: number | null; diets: string[]; meals: string[]; nearby: string[] };
type Price = {
  diet: string; meals: string; kitchens: number; plans: number;
  min_paise: number; median_paise: number; max_paise: number; median_meals_per_week: number;
};
type Overview = { kitchens: number; areas: Area[]; prices: Price[]; as_of: string };
type Listed = { slug: string; from_price_paise: number | null };

async function overview(client: Client): Promise<Overview> {
  const { data, error } = await client.rpc('marketplace_overview');
  if (error) throw error;
  return data as unknown as Overview;
}

describe('G1: SEO overview over the API', () => {
  let anon: Client;

  beforeAll(async () => {
    const admin = await loginAs('+919000000099');
    await enableFlags(admin.client, ['marketplace']);
    anon = anonClient();
  });

  it('gives anyone aggregates only', async () => {
    const o = await overview(anon);
    expect(o.kitchens).toBeGreaterThan(0);
    // The seed's live kitchen (Infocity Home Kitchen) delivers to Infocity.
    expect(o.areas.find((a) => a.name === 'Infocity')?.kitchens).toBeGreaterThan(0);
    expect(JSON.stringify(o)).not.toMatch(/"(id|lat|lng|slug|phone|owner_id|fssai_no|kitchen_id)"/);
    for (const p of o.prices) {
      expect(p.min_paise).toBeLessThanOrEqual(p.median_paise);
      expect(p.median_paise).toBeLessThanOrEqual(p.max_paise);
      expect(p.kitchens).toBeLessThanOrEqual(p.plans);
      expect(p.median_meals_per_week).toBeGreaterThan(0);
    }
    for (const a of o.areas) {
      expect(a.nearby).not.toContain(a.name);
      expect(a.nearby.length).toBeLessThanOrEqual(5);
      if (a.kitchens === 0) expect([a.from_price_paise, a.diets, a.meals], a.name).toEqual([null, [], []]);
    }
  });

  it('counts the same kitchens per area as the directory', async () => {
    // Other suites may list a kitchen meanwhile: compare only when the overviews read before and after
    // the directory agree.
    for (let attempt = 0; attempt < 3; attempt++) {
      const before = await overview(anon);
      const served = before.areas.filter((a) => a.kitchens > 0);
      expect(served.length).toBeGreaterThan(0);
      const lists = await Promise.all(served.map((a) => anon.rpc('kitchen_directory', { p_area: a.name })));
      const after = await overview(anon);
      if (JSON.stringify(before.areas) !== JSON.stringify(after.areas)) continue;
      served.forEach((a, i) => {
        const list = lists[i]!.data as unknown as Listed[];
        expect(list.length, a.name).toBe(a.kitchens);
        const prices = list.map((k) => k.from_price_paise).filter((x): x is number => x != null);
        expect(prices.length ? Math.min(...prices) : null, a.name).toBe(a.from_price_paise);
      });
      return;
    }
    throw new Error('the listed kitchens kept changing during the test');
  });
});
