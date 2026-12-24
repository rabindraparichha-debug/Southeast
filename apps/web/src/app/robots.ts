import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-paths';

// Crawlers (G1, D-189): the public website only. Customer pages (/c/<token>), lead confirmation links,
// referral join links and every signed-in screen stay out of search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/c$', '/c/', '/find/confirm', '/k/*/join', '/login', '/onboarding', '/admin', '/print',
        // Poster short links and printable posters (G2): redirects and print sheets, not pages.
        '/p/', '/poster',
        '/customers', '/delivery', '/desk', '/inbox', '/insights', '/inventory', '/menu', '/money', '/plans', '/reports',
        '/requests', '/settings', '/sheet', '/team', '/rider', '/stock-entry',
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
