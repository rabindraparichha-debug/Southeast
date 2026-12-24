// Sales and marketing helpers (G2, D-193): campaign codes for "Hi TIFFIN <code>" posters, where a
// poster's short link sends people, a kitchen's own share link and Google review links. Pure logic,
// shared by the web app (poster pages, /p/<code>) and the mobile app (QR maker, share screen).

/** Words the lead bot reads as part of a sentence, never as a code ("Hi tiffin near Patia"). Same list as parseEntry. */
const NOT_CODES = new Set(['near', 'service', 'please', 'chahiye']);
const MAX_CODE = 40;

/**
 * A campaign code people can send after "Hi TIFFIN": lowercase letters, digits and single dashes,
 * 2–40 characters, starting and ending with a letter or digit (the lead bot reads
 * `[a-z0-9][a-z0-9-]{1,40}`). Spaces and underscores become dashes; anything else is dropped.
 * Null when nothing usable is left, or when the bot would read it differently: one of its sentence
 * words, or a "vendor" part (the bot takes "Hi TIFFIN vendor-…" for a kitchen owner).
 */
export function campaignCode(raw: string): string | null {
  const s = raw
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+/, '')
    .slice(0, MAX_CODE)
    .replace(/-+$/, '');
  if (s.length < 2 || NOT_CODES.has(s) || s.split('-').includes('vendor')) return null;
  return s;
}

/** Lead sources the website form accepts (`/find?src=`), same list as apps/web/src/lib/public.ts. */
export type WebLeadSource = 'website' | 'instagram' | 'google_ads' | 'referral' | 'other';

/**
 * The lead source a code stands for on the website form, by its first part like the lead bot
 * (`ig-`/`fb-` Instagram, `gads-` Google Ads, `web-` website, `ref-` referral). Anything else is a
 * poster or another offline code: `other` (the bot calls those WhatsApp leads).
 */
export function campaignSource(code: string): WebLeadSource {
  const prefix = code.split('-')[0] ?? '';
  const map: Record<string, WebLeadSource> = { ig: 'instagram', fb: 'instagram', gads: 'google_ads', web: 'website', ref: 'referral' };
  return map[prefix] ?? 'other';
}

/** The message a poster asks people to send. */
export function hiTiffinText(code: string): string {
  return `Hi TIFFIN ${code}`;
}

/** wa.me link with a prefilled message; null without a usable number (10+ digits, country code included). */
export function whatsappLink(number: string | null | undefined, text: string): string | null {
  const digits = (number ?? '').replace(/\D/g, '');
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export type PosterTarget = { kind: 'whatsapp'; url: string } | { kind: 'form'; path: string } | { kind: 'none' };

/**
 * Where a poster's short link (`/p/<code>`) sends people right now. WhatsApp first while customer
 * messages are on (the bot qualifies the lead); else the website form while the marketplace is on;
 * else nowhere yet (a "starting soon" page). Printed posters keep working when the switches change.
 */
export function posterTarget(code: string, opts: { whatsapp: boolean; marketplace: boolean; number?: string | null }): PosterTarget {
  const wa = opts.whatsapp ? whatsappLink(opts.number, hiTiffinText(code)) : null;
  if (wa) return { kind: 'whatsapp', url: wa };
  if (opts.marketplace) return { kind: 'form', path: `/find?src=${campaignSource(code)}&c=${encodeURIComponent(code)}` };
  return { kind: 'none' };
}

/** Short poster link: the QR code of a campaign poster. */
export function posterLinkPath(code: string): string {
  return `/p/${code}`;
}

/**
 * Campaign of a lead that came through a kitchen's own share link (`/k/<slug>?via=own`). The server
 * reads it back with `private.own_link_kitchen` (same 60-character cut): a customer who starts a trial
 * with that kitchen from there is the kitchen's own customer, never the platform's (D-190).
 */
export function ownCampaign(slug: string): string {
  return `own-${slug}`.slice(0, 60);
}

/** A kitchen's own share link (the link and QR on the owner's Share screen). */
export function kitchenSharePath(slug: string): string {
  return `/k/${slug}?via=own`;
}

// Google Business Profile review links: g.page/r/…/review, maps.app.goo.gl/…, search.google.com/local/
// writereview?placeid=…, google.com/maps/…. Same rule as the kitchens.google_review_url check.
// (Postgres regexes cannot count past 255, so the length is a separate check in both places.)
const GOOGLE_REVIEW = /^https:\/\/(?:g\.page|maps\.app\.goo\.gl|goo\.gl|search\.google\.com|(?:www\.|maps\.)?google\.(?:com|co\.in))\/[^\s<>"']+$/;
export const GOOGLE_REVIEW_MAX = 320;

/** The owner's Google review link, trimmed; null when it is not an https Google link (320 characters at most). */
export function googleReviewUrl(raw: string | null | undefined): string | null {
  const s = (raw ?? '').trim();
  return s.length <= GOOGLE_REVIEW_MAX && GOOGLE_REVIEW.test(s) ? s : null;
}

/**
 * A QR code's dark modules as runs per row ([start, length]), so it can be drawn with a few views
 * per row instead of one per module.
 */
export function qrRuns(size: number, isDark: (row: number, col: number) => boolean): [number, number][][] {
  const rows: [number, number][][] = [];
  for (let r = 0; r < size; r++) {
    const runs: [number, number][] = [];
    let start = -1;
    for (let c = 0; c <= size; c++) {
      const dark = c < size && isDark(r, c);
      if (dark && start < 0) start = c;
      if (!dark && start >= 0) {
        runs.push([start, c - start]);
        start = -1;
      }
    }
    rows.push(runs);
  }
  return rows;
}
