// Pure helpers for the public SEO pages (G1, D-189): URL slugs for areas, price labels and the
// monthly cost estimate. The web pages and their tests share them.
import { formatPaise } from './money';

/** URL slug of an area or city name: "KIIT Square" -> "kiit-square", "Unit 4" -> "unit-4". */
export function placeSlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** The item whose name has this slug (area pages look their area up this way). */
export function findBySlug<T extends { name: string }>(items: readonly T[], slug: string): T | undefined {
  const want = placeSlug(slug);
  return want ? items.find((i) => placeSlug(i.name) === want) : undefined;
}

/** Average weeks in a month. */
const WEEKS_PER_MONTH = 52 / 12;

/**
 * About what a plan costs a month: price per meal × meals a week × 52/12, rounded to the rupee.
 * Plans are charged per meal, so this is only an estimate for the page ("about ₹1,690 a month").
 */
export function monthlyEstimatePaise(pricePerMealPaise: number, mealsPerWeek: number): number {
  if (!(pricePerMealPaise > 0) || !(mealsPerWeek > 0)) return 0;
  return Math.round((pricePerMealPaise * mealsPerWeek * WEEKS_PER_MONTH) / 100) * 100;
}

const MEAL_LABEL: Record<string, string> = { lunch: 'Lunch', dinner: 'Dinner', 'lunch+dinner': 'Lunch + dinner' };

/** The overview's meals key ("lunch", "dinner", "lunch+dinner") as page text. */
export function mealsLabel(meals: string): string {
  return MEAL_LABEL[meals] ?? meals;
}

/** "₹60 – ₹80" for a range, "₹70" when both ends are the same. */
export function priceRangeLabel(minPaise: number, maxPaise: number): string {
  return minPaise === maxPaise ? formatPaise(minPaise) : `${formatPaise(minPaise)} – ${formatPaise(maxPaise)}`;
}

/** Safe text for a <script type="application/ld+json"> tag: no "<" can close the script early. */
export function jsonLdText(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
