import Link from 'next/link';

/**
 * "Get matched" buttons on the SEO pages (G1). Both carry one campaign code per page, `web-<campaign>`
 * (e.g. web-seo-patia), so the funnel shows SEO leads per page whichever button was used: the form
 * link as `/find?src=website&c=web-seo-…`, the WhatsApp button as "Hi TIFFIN web-seo-…" (the lead bot
 * reads `web-` codes as website leads). WhatsApp is shown only while the bot answers customers
 * (customer_whatsapp on) and the platform number is set.
 */
export function SeoCta({ area, campaign, whatsapp }: { area?: string; campaign: string; whatsapp: boolean }) {
  const code = `web-${campaign}`;
  const params = new URLSearchParams({ src: 'website', c: code });
  if (area) params.set('area', area);
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
  const waText = `Hi TIFFIN ${code}`;
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Link href={`/find?${params}`} className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-3 font-medium text-white hover:bg-brand-700">
        Show me 2–3 kitchens with space{area ? ` in ${area}` : ''}
      </Link>
      {whatsapp && number && (
        <a href={`https://wa.me/${number}?text=${encodeURIComponent(waText)}`} rel="nofollow"
          className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-3 font-medium text-ink-800 ring-1 ring-ink-200 hover:bg-ink-50">
          Ask on WhatsApp
        </a>
      )}
    </div>
  );
}
