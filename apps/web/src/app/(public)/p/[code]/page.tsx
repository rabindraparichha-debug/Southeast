import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { campaignCode, posterTarget } from '@tiffin/core';
import { getFlags } from '@/lib/flags';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = { title: SITE_NAME, robots: { index: false, follow: false } };

// The short link in a campaign poster's QR code (G2, D-193). Where it goes is decided at scan time, so
// printed posters keep working when the phase switches change: WhatsApp ("Hi TIFFIN <code>", the bot
// qualifies the lead) while customer messages are on, else the website form while the marketplace is
// on, else a "starting soon" note. Never an open redirect: only wa.me or our own /find.
export default async function PosterLink({ params }: PageProps<'/p/[code]'>) {
  const { code: raw } = await params;
  const code = campaignCode(raw);
  if (!code) notFound();
  if (code !== raw) redirect(`/p/${code}`); // typed by hand: KIIT-Hostel → kiit-hostel
  const flags = await getFlags();
  const target = posterTarget(code, {
    whatsapp: flags.customer_whatsapp, marketplace: flags.marketplace, number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  });
  if (target.kind === 'whatsapp') redirect(target.url);
  if (target.kind === 'form') redirect(target.path);
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold text-ink-900">Home-style tiffins in Bhubaneswar: starting soon</h1>
      <p className="mt-3 text-ink-600">
        We are listing FSSAI-registered home kitchens near you. Please scan this code again in a few days.
      </p>
    </div>
  );
}
