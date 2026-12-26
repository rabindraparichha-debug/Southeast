import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { campaignCode, formatPhone, hiTiffinText, posterLinkPath, posterTarget } from '@tiffin/core';
import { getFlags } from '@/lib/flags';
import { absoluteUrl, SITE_NAME } from '@/lib/site-paths';
import { Poster, SITE_HOST } from '@/components/poster';

export const metadata: Metadata = { title: `Poster · ${SITE_NAME}` };

// A platform campaign poster (G2): hostels, PGs, offices, hospital help desks. The QR holds the short
// link /p/<code>, which decides at scan time where to go (posterTarget); the code shows which poster
// brought the lead (Admin → Funnel). Opened from the app's poster maker or by the team on the web.
export default async function CampaignPoster({ params }: PageProps<'/poster/hi/[code]'>) {
  const { code: raw } = await params;
  const code = campaignCode(raw);
  if (!code) notFound();
  if (code !== raw) permanentRedirect(`/poster/hi/${code}`);
  const flags = await getFlags();
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const target = posterTarget(code, { whatsapp: flags.customer_whatsapp, marketplace: flags.marketplace, number });
  const link = posterLinkPath(code);
  const digits = (number ?? '').replace(/\D/g, '');
  return (
    <Poster
      qrUrl={absoluteUrl(link)}
      eyebrow="Lunch and dinner near you"
      title="Home-style tiffin, delivered"
      lines={['From FSSAI-registered home kitchens nearby.', 'Start with a small trial. Skip or pause any day.']}
      scanLine="Scan with your phone camera"
      fallback={target.kind === 'whatsapp'
        ? <>or WhatsApp <b>“{hiTiffinText(code)}”</b> to <b>{formatPhone(`+${digits}`)}</b></>
        : <>or open <b>{SITE_HOST}{link}</b></>}
      footer="You pay the kitchen directly. We never hold your money."
      notice={target.kind === 'none' && (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800 ring-1 ring-amber-200">
          Scanning this poster now shows “starting soon”: switch on the marketplace or customer WhatsApp (Admin → Phase switches)
          before you put it up. Printed posters start working by themselves once you do.
        </p>
      )}
    />
  );
}
