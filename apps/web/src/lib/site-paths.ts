// Public website addresses (G1, D-189): the base URL and the SEO page paths. No server-only imports,
// so the proxy can use it too.
import type { Metadata } from 'next';
import { placeSlug } from '@tiffin/core';

/**
 * Absolute base URL of the public website, without a trailing slash. Canonical links, the sitemap
 * and share previews use it. NEXT_PUBLIC_SITE_URL in production (apps/web/.env.example); on Vercel
 * the production domain is used when it is unset; locally http://localhost:3000.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/+$/, '');

export const SITE_NAME = 'Tiffin Bhubaneswar';

/** The one city so far. Areas are rows of public.areas with this city. */
export const CITY = { name: 'Bhubaneswar', slug: 'bhubaneswar', region: 'Odisha' } as const;

export const CITY_PATH = `/tiffin-service/${CITY.slug}`;
export const PRICE_PATH = `${CITY_PATH}/price`;
export const areaPath = (name: string) => `${CITY_PATH}/${placeSlug(name)}`;
export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/** The price guide is indexed only once it describes several kitchens, not one. */
export const MIN_KITCHENS_FOR_PRICE_GUIDE = 3;

/**
 * Metadata for a public page: title, description, canonical link, share preview (Open Graph and
 * X/Twitter) and, for thin pages, noindex. Pages set openGraph whole, so the site name goes in here.
 */
export function pageMeta(m: { title: string; description: string; path: string; image?: string | null; noindex?: boolean }): Metadata {
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: m.path },
    openGraph: {
      title: m.title, description: m.description, url: m.path, siteName: SITE_NAME, locale: 'en_IN', type: 'website',
      ...(m.image ? { images: [{ url: m.image }] } : {}),
    },
    twitter: { card: m.image ? 'summary_large_image' : 'summary', title: m.title, description: m.description },
    ...(m.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
