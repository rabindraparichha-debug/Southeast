import QRCode from 'qrcode';
import type { ReactNode } from 'react';
import { PrintButton } from './print-button';
import { SITE_NAME, SITE_URL } from '@/lib/site-paths';

/** The site's address without the scheme, for "or type …" lines. */
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, '');

/**
 * One A4 poster (G2): a big QR code with a headline, printable from a phone or a computer. The QR is
 * an inline SVG (crisp at any print size). `notice` shows on screen only (never printed).
 */
export async function Poster({ qrUrl, eyebrow, title, lines, scanLine, fallback, footer, notice }: {
  qrUrl: string; eyebrow?: string; title: string; lines: string[]; scanLine: string; fallback?: ReactNode; footer: string;
  notice?: ReactNode;
}) {
  const svg = await QRCode.toString(qrUrl, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
  return (
    <>
      <div className="mx-auto mb-4 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <div className="text-sm text-ink-600">
          <p className="font-medium text-ink-900">Poster for printing (A4)</p>
          <p>On a phone: Share → Print, or save it as a PDF and send it to a print shop.</p>
        </div>
        <PrintButton label="Print or save as PDF" />
      </div>
      {notice && <div className="mx-auto mb-4 max-w-[210mm] px-4 print:hidden">{notice}</div>}
      <article
        data-testid="poster"
        className="mx-auto flex aspect-[210/297] w-full max-w-[210mm] flex-col items-center justify-between bg-white p-[10mm] text-center shadow-sm print:h-[297mm] print:w-[210mm] print:max-w-none print:shadow-none"
      >
        <div className="flex items-center gap-2 text-lg font-semibold text-ink-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-xl text-white" aria-hidden>🍱</span>
          {SITE_NAME}
        </div>
        <div className="space-y-3">
          {eyebrow && <p className="text-lg font-medium tracking-wide text-brand-700 uppercase">{eyebrow}</p>}
          <h1 className="text-4xl leading-tight font-bold text-ink-900 sm:text-5xl">{title}</h1>
          {lines.map((l) => <p key={l} className="text-xl text-ink-700">{l}</p>)}
        </div>
        <div className="flex w-[62%] flex-col items-center gap-3">
          <div className="aspect-square w-full [&>svg]:h-full [&>svg]:w-full" role="img" aria-label={`QR code for ${qrUrl}`}
            dangerouslySetInnerHTML={{ __html: svg }} />
          <p className="text-2xl font-semibold text-ink-900">{scanLine}</p>
          {fallback && <div className="text-lg text-ink-700">{fallback}</div>}
        </div>
        <p className="text-sm text-ink-500">{footer}</p>
      </article>
    </>
  );
}
